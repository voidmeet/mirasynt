"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { cn, mailto } from "@/lib/utils";

const timelines = ["As soon as possible", "Within 1–3 months", "3+ months out", "Just exploring"];

/**
 * Short project-brief form (research: short forms convert best).
 * There is no backend yet, so submitting composes a pre-filled email in the
 * visitor's mail app. Swap `handleSubmit` for a POST to a form service or
 * API route when one is set up.
 */
export function ContactForm() {
  const [selected, setSelected] = useState<string[]>([]);
  const [timeline, setTimeline] = useState(timelines[1]);
  const [sent, setSent] = useState(false);

  // Pre-select a service when arriving from a service page (?service=slug).
  useEffect(() => {
    const preset = new URLSearchParams(window.location.search).get("service");
    if (preset && services.some((s) => s.slug === preset)) setSelected([preset]);
  }, []);

  function toggle(slug: string) {
    setSelected((cur) => (cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug]));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const company = String(data.get("company") || "").trim();
    const message = String(data.get("message") || "").trim();
    const picked = services.filter((s) => selected.includes(s.slug)).map((s) => s.title);

    const details = [
      `Name: ${name}`,
      `Email: ${email}`,
      company && `Company: ${company}`,
      picked.length > 0 && `Interested in: ${picked.join(", ")}`,
      `Timeline: ${timeline}`,
    ].filter(Boolean);
    const body = `${details.join("\n")}\n\n${message}`;

    window.location.href = mailto(site.email, `Project enquiry${company ? ` — ${company}` : ` — ${name}`}`, body);
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Your name" name="name" autoComplete="name" required />
        <Field label="Work email" name="email" type="email" autoComplete="email" required />
        <Field label="Company (optional)" name="company" autoComplete="organization" className="sm:col-span-2" />
      </div>

      <fieldset>
        <legend className="mb-3 block text-sm font-medium text-night-muted">What do you need? (optional)</legend>
        <div className="flex flex-wrap gap-2">
          {services.map((s) => {
            const on = selected.includes(s.slug);
            return (
              <button
                key={s.slug}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(s.slug)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition-colors",
                  on ? "border-midnight bg-midnight text-white" : "border-night/20 hover:border-midnight",
                )}
              >
                {s.title}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 block text-sm font-medium text-night-muted">Timeline</legend>
        <div className="flex flex-wrap gap-2">
          {timelines.map((t) => (
            <label
              key={t}
              className={cn(
                "cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-mira",
                timeline === t ? "border-midnight bg-midnight text-white" : "border-night/20 hover:border-midnight",
              )}
            >
              <input
                type="radio"
                name="timeline"
                value={t}
                checked={timeline === t}
                onChange={() => setTimeline(t)}
                className="sr-only"
              />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="message" className="mb-3 block text-sm font-medium text-night-muted">
          Tell us about the project
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="What are you building, who is it for, and what does success look like?"
          className="w-full resize-y rounded-2xl border border-night/20 bg-white px-5 py-4 text-lg placeholder:text-night/40 focus:border-midnight focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-mira px-8 text-base font-medium text-white transition-colors hover:bg-midnight"
        >
          Send enquiry
          <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </button>
        <p className="text-sm text-night-muted" aria-live="polite">
          {sent
            ? `Your email app should open with the brief filled in. If it didn't, write to ${site.email}.`
            : "Opens your email app with the brief pre-filled."}
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  className,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-3 block text-sm font-medium text-night-muted">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="h-14 w-full rounded-2xl border border-night/20 bg-white px-5 text-lg placeholder:text-night/40 focus:border-midnight focus:outline-none"
      />
    </div>
  );
}
