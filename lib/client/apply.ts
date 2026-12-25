/** Application page: turns the form into an email that the applicant sends from their own address. */
import { $, type Cleanup } from "./dom";

export function mountApply(root: HTMLElement): Cleanup {
  const off = new AbortController();
  const { signal } = off;
  const form = $<HTMLFormElement>("form", root)!;
  const ready = $("[data-ready]", form)!;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const role = form.dataset.role || v("role");
    const to = form.dataset.to!;
    const subject = `Application: ${role} (${v("name")})`;
    const body = [
      `Role: ${role}`,
      `Name: ${v("name")}`,
      `Email: ${v("email")}`,
      ...(v("phone") ? [`Phone: ${v("phone")}`] : []),
      `Wants to work: ${v("way")}`,
      ...(v("link") ? [`Work: ${v("link")}`] : []),
      "", v("message"),
    ].join("\n");
    const q = (s: string) => encodeURIComponent(s);
    $<HTMLAnchorElement>("[data-gmail]", ready)!.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${q(to)}&su=${q(subject)}&body=${q(body)}`;
    $<HTMLAnchorElement>("[data-mail]", ready)!.href = `mailto:${to}?subject=${q(subject)}&body=${q(body.replace(/\n/g, "\r\n"))}`;
    $("[data-copy]", ready)!.dataset.copy = `To: ${to}\nSubject: ${subject}\n\n${body}`;
    ready.hidden = false;
    ready.focus({ preventScroll: true });
    ready.scrollIntoView({ block: "center", behavior: document.documentElement.classList.contains("motion") ? "smooth" : "auto" });
  }, { signal });

  // Anything changed afterwards has to be written out again.
  form.addEventListener("input", () => (ready.hidden = true), { signal });
  return () => off.abort();
}
