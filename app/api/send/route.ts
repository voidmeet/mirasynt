import { skills } from "@/data/content";
import { site } from "@/data/site";
import { applicationMail, briefMail, cvProblem, type Mail } from "@/lib/mail";

/**
 * Sends the application and project forms to the company inbox through Resend.
 * Needs RESEND_API_KEY. Without it, or when sending fails, the form offers the visitor's own email instead.
 */
export const runtime = "nodejs";

const LIMITS: Record<string, number> = { message: 8000, link: 500 };
const recent = new Map<string, number[]>();

/** A brake on floods, per server instance. */
function tooMany(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.size > 1000) recent.clear();
  recent.set(ip, [...hits, now]);
  return hits.length >= 6;
}

const no = (status: number, error: string) => Response.json({ error }, { status });

/** The name of a file can lie, its first bytes less so. */
function looksLikeCv(b: Buffer) {
  const head = b.subarray(0, 4).toString("hex");
  return b.subarray(0, 1024).includes("%PDF-") || head === "504b0304" || head === "d0cf11e0";
}

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return no(503, "Sending is not set up.");

  const origin = req.headers.get("origin");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== req.headers.get("host")) return no(403, "Not allowed.");
  if (tooMany(req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown")) return no(429, "That is a lot of messages in a short time.");

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return no(400, "The form did not arrive in one piece. Try again.");
  }
  const v = (k: string) => {
    const s = form.get(k);
    return typeof s === "string" ? s.replace(/\r\n/g, "\n").trim().slice(0, LIMITS[k] ?? 200) : "";
  };
  // A field that people can't see. Only bots fill it in.
  if (v("website")) return no(403, "Not allowed.");
  if (!v("name") || !v("message")) return no(422, "Fill in your name and message.");
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(v("email"))) return no(422, "Check your email address.");

  let mail: Mail;
  const attachments: { filename: string; content: string }[] = [];
  if (v("kind") === "application") {
    if (!v("role")) return no(422, "Fill in the role you want.");
    mail = applicationMail(v, v("role"));
    const cv = form.get("cv");
    if (cv instanceof File && cv.size > 0) {
      const problem = cvProblem(cv);
      if (problem) return no(422, problem);
      const bytes = Buffer.from(await cv.arrayBuffer());
      if (!looksLikeCv(bytes)) return no(422, "Your CV has to be a PDF or Word file.");
      attachments.push({ filename: cv.name.replace(/[^\p{L}\p{N} ._()-]/gu, "_").slice(-120), content: bytes.toString("base64") });
    }
  } else if (v("kind") === "brief") {
    const picked = form.getAll("piece");
    mail = briefMail(v, skills.filter((s) => picked.includes(s.piece)).map((s) => s.line));
  } else return no(400, "Unknown form.");

  try {
    const id = v("id");
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        // Pressing send twice still delivers one email.
        ...(/^[\w-]{16,64}$/.test(id) ? { "Idempotency-Key": id } : {}),
      },
      body: JSON.stringify({
        from: process.env.MAIL_FROM || "Mirasynt website <onboarding@resend.dev>",
        to: [process.env.MAIL_TO || site.email],
        reply_to: v("email"),
        subject: mail.subject,
        text: mail.body,
        ...(attachments.length ? { attachments } : {}),
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (res.ok) return Response.json({ ok: true });
    // The reason only: never what the visitor wrote.
    const why = (await res.json().catch(() => null)) as { name?: string } | null;
    console.error("send: Resend refused", res.status, why?.name ?? "");
  } catch (e) {
    console.error("send: Resend not reached", e instanceof Error ? e.name : "");
  }
  return no(502, "It could not be sent.");
}
