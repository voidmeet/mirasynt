/** Sends a form to app/api/send. If that fails, offers the same email ready to send from the visitor's own address. */
import type { Mail } from "../mail";
import { $, type Cleanup } from "./dom";

const newId = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}-web`);

export function mountSend(form: HTMLFormElement, kind: "application" | "brief", write: (v: (name: string) => string) => Mail): Cleanup {
  const off = new AbortController();
  const { signal } = off;
  const button = $<HTMLButtonElement>('button[type="submit"]', form)!;
  const label = button.textContent;
  const status = $("[data-status]", form)!;
  const sent = $("[data-sent]", form)!;
  const ready = $("[data-ready]", form)!;
  let id = newId();
  let busy = false;

  const say = (text: string, bad = false) => {
    status.textContent = text;
    status.classList.toggle("is-bad", bad);
  };
  const show = (panel: HTMLElement) => {
    panel.hidden = false;
    panel.focus({ preventScroll: true });
    panel.scrollIntoView({ block: "center", behavior: document.documentElement.classList.contains("motion") ? "smooth" : "auto" });
  };

  function offer({ subject, body }: Mail) {
    const to = form.dataset.to!;
    const q = encodeURIComponent;
    $<HTMLAnchorElement>("[data-gmail]", ready)!.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${q(to)}&su=${q(subject)}&body=${q(body)}`;
    $<HTMLAnchorElement>("[data-mail]", ready)!.href = `mailto:${to}?subject=${q(subject)}&body=${q(body.replace(/\n/g, "\r\n"))}`;
    $("[data-copy]", ready)!.dataset.copy = `To: ${to}\nSubject: ${subject}\n\n${body}`;
    show(ready);
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (busy) return;
    busy = true;
    const data = new FormData(form);
    const mail = write((k) => String(data.get(k) ?? "").replace(/\r\n/g, "\n").trim());
    data.set("kind", kind);
    data.set("id", id);
    if (form.dataset.role) data.set("role", form.dataset.role);
    sent.hidden = ready.hidden = true;
    button.setAttribute("aria-disabled", "true");
    button.textContent = "Sending…";
    say("Sending. This takes a few seconds.");
    let problem = "";
    let ok = false;
    try {
      const res = await fetch("/api/send", { method: "POST", body: data, signal: AbortSignal.timeout(60_000) });
      ok = res.ok;
      if (res.status === 422) problem = ((await res.json()) as { error: string }).error;
    } catch {
      /* offline or timed out: the offer below covers it */
    }
    busy = false;
    button.removeAttribute("aria-disabled");
    button.textContent = label;
    if (signal.aborted) return;
    if (ok) {
      form.reset();
      form.dispatchEvent(new Event("sent"));
      id = newId();
      say("");
      show(sent);
    } else if (problem) say(problem, true);
    else {
      say("");
      offer(mail);
    }
  }, { signal });

  // Changed after sending: it is a new message.
  form.addEventListener("input", () => {
    if (busy) return;
    id = newId();
    sent.hidden = ready.hidden = true;
    say(status.dataset.note!);
  }, { signal });
  return () => off.abort();
}
