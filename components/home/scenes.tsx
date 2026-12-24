"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { practices, servicesByPractice } from "@/data/services";
import { engagementModels, principles, processSteps } from "@/data/content";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/* Synthesis: eight disciplines fly into one pulse (pinned, scrubbed)  */
/* ------------------------------------------------------------------ */
const disciplines = [
  { label: "Strategy", x: 20, y: 18 },
  { label: "Design", x: 78, y: 14 },
  { label: "Web", x: 13, y: 50 },
  { label: "Mobile", x: 84, y: 44 },
  { label: "Cloud", x: 20, y: 84 },
  { label: "DevOps", x: 74, y: 86 },
  { label: "AI", x: 44, y: 10 },
  { label: "Quality", x: 50, y: 92 },
];

export function Synthesis() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reduced()) {
        gsap.set(".syn-word", { autoAlpha: 0 });
        return;
      }
      const words = gsap.utils.toArray<HTMLElement>(".syn-word");
      const center = root.current!.querySelector<HTMLElement>(".syn-core")!;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=160%", scrub: 0.8, pin: true },
      });
      words.forEach((w, i) => {
        tl.to(
          w,
          {
            x: () => {
              const a = w.getBoundingClientRect();
              const b = center.getBoundingClientRect();
              return b.left + b.width / 2 - (a.left + a.width / 2) - (gsap.getProperty(w, "x") as number) * 0;
            },
            y: () => {
              const a = w.getBoundingClientRect();
              const b = center.getBoundingClientRect();
              return b.top + b.height / 2 - (a.top + a.height / 2);
            },
            scale: 0.2,
            autoAlpha: 0,
            ease: "power2.in",
            duration: 0.8,
          },
          i * 0.05,
        );
      });
      tl.fromTo(".syn-core", { scale: 0.6 }, { scale: 1.6, ease: "power2.out", duration: 0.6 }, 0.6)
        .fromTo(".syn-copy", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.45 }, 1.2)
        .to({}, { duration: 0.35 });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="grain relative flex h-[100svh] items-center overflow-hidden bg-midnight" aria-labelledby="syn-title">
      <div className="starfield absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="absolute inset-0" aria-hidden="true">
        {disciplines.map((d) => (
          <span
            key={d.label}
            className="syn-word absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-star/15 bg-space/60 px-5 py-2.5 font-display text-sm text-star backdrop-blur sm:text-lg"
            style={{ left: `${d.x}%`, top: `${d.y}%` }}
          >
            {d.label}
          </span>
        ))}
      </div>
      <div className="shell relative flex flex-col items-center text-center">
        <span className="syn-core relative mb-12 block h-16 w-16" aria-hidden="true">
          <span className="absolute inset-0 animate-ring rounded-full border-2 border-mira" />
          <span className="absolute inset-[22%] rounded-full bg-mira shadow-[0_0_60px_20px_rgba(255,77,46,0.45)]" />
        </span>
        <div className="syn-copy">
          <h2 id="syn-title" className="mx-auto max-w-[22ch] text-d-2">
            Eight disciplines. One team. One outcome you can hold us to.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lead text-star-muted">
            Strategy, design, engineering, cloud, AI and quality work from one plan, in one room. That is what synthesis
            means to us, and where the name comes from.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Practices: horizontal rail on desktop, stacked on mobile             */
/* ------------------------------------------------------------------ */
const practiceArt: Record<string, React.ReactNode> = {
  product: (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <rect x="30" y="40" width="140" height="96" rx="10" fill="none" stroke="currentColor" strokeWidth="4" />
      <rect x="60" y="80" width="42" height="80" rx="8" fill="#FF4D2E" />
      <path d="M44 62h60M44 76h36" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  ),
  platform: (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <path d="M40 130h120M40 100h120M40 70h120" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <circle cx="70" cy="70" r="9" fill="#FF4D2E" />
      <circle cx="120" cy="100" r="9" fill="#FFB547" />
      <circle cx="90" cy="130" r="9" fill="currentColor" />
    </svg>
  ),
  intelligence: (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <circle cx="100" cy="100" r="22" fill="#FF4D2E" />
      <circle cx="100" cy="100" r="48" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="6 10" />
      <circle cx="100" cy="100" r="74" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.5" />
    </svg>
  ),
  strategy: (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <path d="M40 150 L80 100 L110 120 L160 52" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="160" cy="52" r="12" fill="#FF4D2E" />
    </svg>
  ),
};

export function PracticesRail() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reduced()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.6,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>(".rail-art").forEach((art) => {
          gsap.fromTo(art, { rotate: -12, scale: 0.85 }, { rotate: 0, scale: 1, ease: "none", scrollTrigger: { trigger: art, containerAnimation: tween, start: "left right", end: "center center", scrub: true } });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="day relative overflow-hidden" aria-labelledby="practices-title">
      <div ref={track} className="flex flex-col lg:h-[100svh] lg:w-max lg:flex-row lg:items-stretch">
        <div className="flex flex-col justify-center px-5 py-20 sm:px-8 lg:w-[38vw] lg:px-12 lg:py-0">
          <h2 id="practices-title" className="text-d-2">What we build</h2>
          <p className="mt-6 max-w-md text-lead text-night-muted">
            Four practices, twelve services, one accountable team. Hire us for one thing or all of it.
          </p>
          <div className="mt-10">
            <Button href="/services" variant="night">
              All services
            </Button>
          </div>
          <p className="mt-10 hidden text-sm text-night-muted lg:block">Keep scrolling to move through the practices.</p>
        </div>
        {practices.map((p) => (
          <article key={p.id} className="flex flex-col border-t border-night/10 px-5 py-14 sm:px-8 lg:w-[62vw] lg:max-w-[880px] lg:justify-center lg:border-l lg:border-t-0 lg:px-14 lg:py-0">
            <div className="grid gap-10 lg:grid-cols-[1fr_200px] lg:items-start">
              <div>
                <h3 className="text-d-3">{p.title}</h3>
                <p className="mt-4 max-w-lg text-lg text-night-muted">{p.summary}</p>
              </div>
              <div className="rail-art hidden h-[200px] w-[200px] text-night lg:block">{practiceArt[p.id]}</div>
            </div>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {servicesByPractice(p.id).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex h-full items-start justify-between gap-4 rounded-2xl bg-white/70 p-5 transition-colors hover:bg-midnight hover:text-white"
                  >
                    <span>
                      <span className="block font-medium">{s.title}</span>
                      <span className="mt-1 block text-[15px] text-night-muted transition-colors group-hover:text-star-muted">{s.short}</span>
                    </span>
                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-mira transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </article>
        ))}
        <div className="hidden w-[12vw] lg:block" aria-hidden="true" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Process: the line draws itself and the pulse travels down it         */
/* ------------------------------------------------------------------ */
export function ProcessTrack() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reduced()) {
        gsap.set(".proc-step", { opacity: 1 });
        return;
      }
      const list = root.current!.querySelector<HTMLElement>(".proc-list")!;
      gsap.fromTo(".proc-fill", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 60%", end: "bottom 60%", scrub: true } });
      gsap.fromTo(".proc-pulse", { y: 0 }, { y: () => list.offsetHeight, ease: "none", scrollTrigger: { trigger: list, start: "top 60%", end: "bottom 60%", scrub: true, invalidateOnRefresh: true } });
      gsap.utils.toArray<HTMLElement>(".proc-step").forEach((step) => {
        ScrollTrigger.create({ trigger: step, start: "top 62%", end: "bottom 62%", toggleClass: { targets: step, className: "is-on" } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="grain relative overflow-hidden bg-midnight py-24 lg:py-36" aria-labelledby="process-title">
      <div className="shell grid gap-16 lg:grid-cols-12">
        <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <h2 id="process-title" className="text-d-2">From first call to production</h2>
          <p className="mt-6 max-w-md text-lead text-star-muted">
            A fixed rhythm that keeps work predictable: short discovery, tested design, two-week build cycles and a clean
            launch. You see working software every sprint.
          </p>
        </div>
        <ol className="proc-list relative lg:col-span-6 lg:col-start-7">
          <span className="absolute bottom-0 left-[11px] top-0 w-0.5 bg-star/10" aria-hidden="true" />
          <span className="proc-fill absolute bottom-0 left-[11px] top-0 w-0.5 origin-top bg-gradient-to-b from-mira to-flare" aria-hidden="true" />
          <span className="proc-pulse absolute -top-1.5 left-[3px] block h-[18px] w-[18px] rounded-full bg-mira shadow-[0_0_24px_6px_rgba(255,77,46,0.55)]" aria-hidden="true" />
          {processSteps.map((s, i) => (
            <li key={s.title} className="proc-step group relative pb-16 pl-14 opacity-40 transition-opacity duration-500 last:pb-0 [&.is-on]:opacity-100">
              <span className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-star/20 bg-midnight font-display text-[10px] text-star-muted group-[.is-on]:border-mira group-[.is-on]:text-star">
                {i + 1}
              </span>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-d-3">{s.title}</h3>
                <span className="text-sm text-flare">{s.duration}</span>
              </div>
              <p className="mt-4 max-w-lg text-lg text-star-muted">{s.body}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.outputs.map((o) => (
                  <li key={o} className="rounded-full border border-star/15 px-3.5 py-1.5 text-sm text-star/85">
                    {o}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Engagement picker: answer one question, get the right model         */
/* ------------------------------------------------------------------ */
const situations = [
  { id: "idea", label: "I have an idea", model: 0 },
  { id: "spec", label: "I know what to build", model: 1 },
  { id: "roadmap", label: "I have a product and a roadmap", model: 2 },
];

export function EngagementPicker() {
  const [pick, setPick] = useState(situations[1].id);
  const panel = useRef<HTMLDivElement>(null);
  const current = situations.find((s) => s.id === pick)!;
  const model = engagementModels[current.model];

  const choose = (id: string) => {
    if (id === pick) return;
    setPick(id);
    if (!reduced() && panel.current) gsap.fromTo(panel.current, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" });
  };

  return (
    <section className="day py-24 lg:py-36" aria-labelledby="engage-title">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="engage-title" className="text-d-2">Where are you starting from?</h2>
          <p className="mt-6 max-w-md text-lead text-night-muted">
            Pick the line that sounds most like you. Every model starts with a written scope and estimate, and each one can
            grow into the next.
          </p>
          <div className="mt-10 flex flex-col gap-3" role="radiogroup" aria-label="Your starting point">
            {situations.map((s) => (
              <button
                key={s.id}
                type="button"
                role="radio"
                aria-checked={pick === s.id}
                onClick={() => choose(s.id)}
                className={cn(
                  "flex items-center justify-between rounded-2xl border px-6 py-5 text-left text-lg transition-colors",
                  pick === s.id ? "border-midnight bg-midnight text-white" : "border-night/15 bg-white/60 hover:border-midnight",
                )}
              >
                {s.label}
                <span className={cn("flex h-6 w-6 items-center justify-center rounded-full border", pick === s.id ? "border-mira bg-mira" : "border-night/25")} aria-hidden="true">
                  {pick === s.id && <Check className="h-4 w-4 text-white" />}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <div ref={panel} aria-live="polite" className="relative overflow-hidden rounded-[28px] bg-midnight p-8 text-star sm:p-12">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-star-glow opacity-60 blur-2xl" aria-hidden="true" />
            <p className="relative text-sm text-flare">We&apos;d suggest</p>
            <h3 className="relative mt-3 text-d-2">{model.title}</h3>
            <p className="relative mt-2 text-star-muted">{model.duration}</p>
            <p className="relative mt-8 max-w-md text-lg leading-relaxed text-star/90">{model.body}</p>
            <p className="relative mt-6 text-star-muted">{model.best}</p>
            <div className="relative mt-10">
              <Button href={`/contact`}>Talk about a {model.title.toLowerCase()}</Button>
            </div>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {engagementModels.map((m, i) => (
              <li key={m.title} className={cn("rounded-2xl px-4 py-3 text-sm", i === current.model ? "bg-midnight/90 text-white" : "bg-white/60 text-night-muted")}>
                <span className="block font-medium">{m.title}</span>
                {m.duration}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Principles: statements light up word by word as you read            */
/* ------------------------------------------------------------------ */
export function PrinciplesReveal() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!.querySelector<HTMLElement>("[data-split]")!;
      if (reduced()) {
        el.classList.add("is-split");
        return;
      }
      const split = SplitText.create(el, { type: "words" });
      el.classList.add("is-split");
      gsap.fromTo(split.words, { opacity: 0.14 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 45%", scrub: true } });
      return () => split.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="grain relative overflow-hidden bg-midnight py-24 lg:py-40" aria-labelledby="principles-title">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-star-glow opacity-25 blur-3xl" aria-hidden="true" />
      <div className="shell relative">
        <h2 id="principles-title" className="sr-only">
          How we work with you
        </h2>
        <p data-split className="max-w-[30ch] font-display text-d-3 leading-[1.35] text-star">
          The people you meet on the first call build your product. You own the code, the designs and the accounts from the
          first commit. You see working software every two weeks. And if something is behind or a bad idea, you hear it from us
          first.
        </p>
        <ul className="mt-20 grid gap-px overflow-hidden rounded-[28px] border border-star/10 bg-star/10 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p) => (
            <li key={p.title} className="bg-midnight p-8 lg:p-10">
              <h3 className="font-sans text-xl font-medium">{p.title}</h3>
              <p className="mt-3 text-star-muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
