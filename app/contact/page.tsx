import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { CopyButton } from "@/components/ui/copy-button";
import { ContactForm } from "@/components/contact/contact-form";
import { PulseDot } from "@/components/brand/logo";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a project with Mirasynt. Email ${site.email} or call us: we reply within one business day.`,
  alternates: { canonical: "/contact" },
};

const nextSteps = [
  { title: "We reply", body: "Within one business day, with questions or a time for a call." },
  { title: "Intro call", body: "Thirty minutes to understand your goals, constraints and timeline." },
  { title: "Written plan", body: "A scope, approach and estimate, before you commit to anything." },
];

export default function ContactPage() {
  return (
    <section className="grain relative overflow-hidden pb-24 pt-32 lg:pb-36 lg:pt-44">
      <div className="starfield absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-60 top-40 h-[40rem] w-[40rem] animate-pulse rounded-full bg-star-glow opacity-50 blur-3xl" aria-hidden="true" />
      <div className="shell relative grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-3 text-star-muted">
            <PulseDot />
            Now taking on new projects
          </p>
          <h1 className="mt-6 text-d-1">Let&apos;s build something</h1>
          <p className="mt-8 max-w-md text-lead text-star-muted">
            Tell us a little about your project. No sales script: you&apos;ll talk to the people who&apos;d actually build it.
          </p>

          <div className="mt-12 space-y-3">
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-star/10 bg-space/50 p-5">
              <a href={`mailto:${site.email}`} className="flex min-w-0 items-center gap-4">
                <Mail className="h-5 w-5 shrink-0 text-mira" aria-hidden="true" />
                <span className="truncate text-lg font-medium">{site.email}</span>
              </a>
              <CopyButton value={site.email} label="email address" />
            </div>
            {site.phones.map((p) => (
              <div key={p.tel} className="flex items-center justify-between gap-4 rounded-2xl border border-star/10 bg-space/50 p-5">
                <a href={`tel:${p.tel}`} className="flex items-center gap-4">
                  <Phone className="h-5 w-5 shrink-0 text-mira" aria-hidden="true" />
                  <span className="text-lg font-medium">{p.display}</span>
                </a>
                <CopyButton value={p.tel} label="phone number" />
              </div>
            ))}
          </div>

          <div className="mt-12">
            <h2 className="font-sans text-lg font-medium">What happens next</h2>
            <ol className="mt-5 border-t border-star/20">
              {nextSteps.map((s, i) => (
                <li key={s.title} className="flex gap-5 border-b border-star/10 py-5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mira font-display text-[10px] text-white">{i + 1}</span>
                  <span>
                    <span className="block font-medium">{s.title}</span>
                    <span className="text-star-muted">{s.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="day rounded-[32px] p-6 shadow-[0_40px_120px_-40px_rgba(255,77,46,0.45)] sm:p-10 lg:p-12">
            <h2 className="font-display text-d-4">Project brief</h2>
            <p className="mt-2 text-night-muted">Takes about two minutes.</p>
            <div className="mt-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
