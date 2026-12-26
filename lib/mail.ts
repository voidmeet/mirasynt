/** The emails the two forms write. Used by the server that sends them and by the "send it yourself" fallback. */
export interface Mail { subject: string; body: string }
type Get = (name: string) => string;

const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();
const line = (label: string, v: string) => (v ? [`${label}: ${oneLine(v)}`] : []);

export function applicationMail(v: Get, role: string): Mail {
  return {
    subject: oneLine(`Application: ${role} (${v("name")})`),
    body: [
      ...line("Role", role),
      ...line("Name", v("name")),
      ...line("Email", v("email")),
      ...line("Phone", v("phone")),
      ...line("Wants to work", v("way")),
      ...line("Work", v("link")),
      "", v("message"),
    ].join("\n"),
  };
}

export function briefMail(v: Get, picked: string[]): Mail {
  return {
    subject: oneLine(`Project brief from ${v("company") || v("name")}`),
    body: [
      v("message"), "",
      ...(picked.length ? ["What goes in:", ...picked.map((p) => `- ${p}`), ""] : []),
      ...line("Timing", v("timing")),
      ...line("Name", v("name")),
      ...line("Email", v("email")),
      ...line("Company", v("company")),
    ].join("\n"),
  };
}

/** Hosting accepts requests up to 4.5 MB, so the CV has to stay below that. */
export const CV_LIMIT = 4 * 1024 * 1024;
export const CV_TYPES = [".pdf", ".doc", ".docx"];
export const cvProblem = (f: { name: string; size: number }) =>
  !CV_TYPES.some((t) => f.name.toLowerCase().endsWith(t)) ? "Your CV has to be a PDF or Word file."
  : f.size > CV_LIMIT ? "Your CV is over 4 MB. Choose a smaller file, or paste a link to it instead."
  : null;
