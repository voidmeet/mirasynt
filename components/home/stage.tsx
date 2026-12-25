import Link from "next/link";
import { Outline, Picture, Piece } from "@/components/blocks/picture";
import { Button } from "@/components/ui/button";
import { skills } from "@/data/content";
import { services } from "@/data/services";

/**
 * The home page opens on a table with eight loose blocks. Scrolling assembles them into the m,
 * then turns them into any of the twelve services. Without motion or 3D the scenes simply stack.
 */
export function Stage() {
  return (
    <section data-stage className="stage" aria-label="What Mirasynt does">
      <div className="stage-inner" data-scene="0">
        {/* 1. Arrival */}
        <div data-chapter="0" className="chapter surface surface-plum is-on">
          <div className="shell flex h-full min-h-[inherit] flex-col pb-4 pt-16 lg:pb-5 lg:pt-20">
            <div data-slot className="relative flex min-h-60 flex-1 items-center justify-center">
              <Outline />
              <Picture name="mixed" className="flat max-h-[55svh] w-full" />
            </div>
            <div className="stage-text grid items-end gap-x-10 gap-y-5 pt-4 lg:grid-cols-12">
              <h1 className="text-d-1 lg:col-span-7">Put it together</h1>
              <div className="lg:col-span-5">
                <p className="max-w-[30rem] text-lead text-lilac">
                  Mirasynt designs, builds and runs software. Eight skills, one senior team, and every part in its place.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <Button href="/contact">Start a project</Button>
                  <button type="button" data-build className="text-link hidden min-h-11 text-left [.has-table_&]:block">Put it together for me</button>
                </div>
              </div>
            </div>
            <p data-build-say aria-live="polite" className="stage-text mt-3 min-h-[1.5em] text-pista" />
          </div>
        </div>

        {/* 2. It clicks */}
        <div data-chapter="1" className="chapter surface surface-plum">
          <div className="shell grid h-full min-h-[inherit] grid-rows-[1fr_auto] gap-x-10 pb-8 pt-16 lg:grid-cols-12 lg:grid-rows-1 lg:pb-14 lg:pt-24">
            <div data-slot className="relative flex min-h-56 items-center justify-center lg:order-2 lg:col-span-7">
              <Picture name="m" className="flat max-h-[50svh] w-full" />
            </div>
            <div className="stage-text self-center lg:order-1 lg:col-span-5">
              <h2 className="text-d-2">Eight skills, one team</h2>
              <p className="stage-hint mt-3 text-lilac lg:mt-5 lg:text-lg">Each block is one of ours. Take one out and see what happens.</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 lg:mt-7 lg:max-w-md">
                {skills.map((s) => (
                  <li key={s.piece}>
                    <button type="button" data-skill={s.piece} data-without={s.without} aria-pressed="false" className="group flex min-h-11 w-full items-center gap-3.5 text-left text-lg font-bold lg:min-h-[3.25rem] lg:text-xl">
                      <Piece id={s.piece} className="h-7 w-7 shrink-0 group-aria-pressed:opacity-25 lg:h-8 lg:w-8" />
                      <span className="group-hover:underline group-aria-pressed:line-through group-aria-pressed:decoration-2">{s.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <p data-skill-say aria-live="polite" className="mt-3 min-h-[3.2em] max-w-md text-base leading-normal text-pista sm:min-h-[4.5em] sm:text-lg lg:mt-6 lg:text-xl">
                With all eight in place, it holds.
              </p>
            </div>
          </div>
        </div>

        {/* 3. Services */}
        <div data-chapter="2" className="chapter surface surface-indigo">
          <div className="shell grid h-full min-h-[inherit] grid-rows-[1fr_auto] gap-x-10 pb-7 pt-16 lg:grid-cols-12 lg:grid-rows-1 lg:pb-14 lg:pt-24">
            <div data-slot className="relative flex min-h-52 items-center justify-center lg:order-2 lg:col-span-7">
              <Picture name="robot" fit="stage" className="flat max-h-[56svh] w-full" />
            </div>
            <div className="stage-text self-center lg:order-1 lg:col-span-5">
              <h2 className="text-d-3 lg:text-d-2">Same eight pieces. What do you need?</h2>
              <ul className="mt-4 grid grid-cols-6 gap-1 lg:mt-8 lg:grid-cols-2 lg:gap-x-4 lg:gap-y-0.5">
                {services.map((s) => (
                  <li key={s.slug}>
                    <button
                      type="button"
                      data-service={s.picture}
                      data-title={s.title}
                      data-text={s.short}
                      aria-pressed={s.picture === "robot"}
                      className="flex h-[3.25rem] w-full items-center justify-center gap-3 text-left font-bold leading-tight hover:bg-white/10 aria-pressed:bg-white aria-pressed:text-plum lg:h-12 lg:justify-start lg:px-3"
                    >
                      <Picture name={s.picture} className="h-9 w-10 shrink-0 [[aria-pressed=true]_&_[data-piece=ball]]:fill-plum" />
                      <span className="sr-only lg:not-sr-only">{s.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-4 min-h-[6.5rem] lg:mt-7" aria-live="polite">
                <p data-service-title className="text-xl font-bold lg:hidden">AI Solutions</p>
                <p data-service-text className="max-w-md text-lg text-lilac lg:text-xl">AI that works in production, tested on your own data.</p>
                {services.map((s) => (
                  <Link key={s.slug} data-service-link={s.picture} hidden={s.picture !== "robot"} href={`/services/${s.slug}`} className="text-link mt-2 inline-block py-1.5 text-lg text-pista [&[hidden]]:hidden">
                    See {s.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <button type="button" data-sound aria-pressed="true" className="sound group bottom-4 right-5 hidden min-h-11 px-1 text-base text-lilac hover:text-white sm:right-8 lg:right-12 lg:[.has-table_&]:block">
          Sound <span className="group-aria-pressed:hidden">off</span><span className="hidden group-aria-pressed:inline">on</span>
        </button>
      </div>
    </section>
  );
}
