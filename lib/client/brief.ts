/** Contact form: writes the enquiry into an email, ready to send. */
import { $, $$, type Cleanup } from "./dom";

export function mountBrief(form: HTMLFormElement): Cleanup {
  const off = new AbortController();
  const boxes = $$<HTMLInputElement>('input[name="need"]', form);
  const status = $("[data-status]", form)!;

  // Arriving from a service page or from the Discovery Sprint offer: start the message.
  const q = new URLSearchParams(window.location.search);
  const message = $<HTMLTextAreaElement>("textarea", form)!;
  const known = JSON.parse(form.dataset.services || "{}") as Record<string, { title: string; needs: string[] }>;
  const service = known[q.get("service") ?? ""];
  if (service) {
    boxes.forEach((b) => (b.checked = service.needs.includes(b.dataset.id!)));
    if (!message.value) message.value = `Service: ${service.title}\n\n`;
  } else if (q.get("start") === "discovery" && !message.value) message.value = "We would like to start with a Discovery Sprint.\n\n";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const needs = d.getAll("need").map((n) => `- ${n}`);
    const body = [
      v("message"), "",
      ...(needs.length ? ["We need:", ...needs, ""] : []),
      `Start: ${v("timing")}`,
      `Name: ${v("name")}`,
      `Email: ${v("email")}`,
      ...(v("company") ? [`Company: ${v("company")}`] : []),
    ].join("\n");
    window.location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(`Project enquiry from ${v("company") || v("name")}`)}&body=${encodeURIComponent(body)}`;
    status.textContent = `Your email app should now be open with the message written out. Press send there. If nothing opened, write to ${form.dataset.to}.`;
  }, { signal: off.signal });
  return () => off.abort();
}
