import Link from "next/link";
import { Outline, Picture } from "@/components/blocks/picture";
import { Block } from "@/components/blocks/render";
import { Button } from "@/components/ui/button";
import { Cue } from "@/components/ui/scroll";
import { skills } from "@/data/content";
import { practices, services, servicesByPractice } from "@/data/services";

/** The picture each group of services opens with. */
const lead = { product: "globe", platform: "cloud", intelligence: "robot", strategy: "butterfly" } as const;

/**
 * The home page opens on a table with eight loose blocks. Scrolling carries them into the m, then through one
 * picture for each group of services (lib/client/stage.ts). Without motion or 3D the scenes simply stack.
 */
export function Stage() {
  return (
    <section data-stage className="stage" aria-label="What Mirasynt does">
      <div className="stage-inner">
        {/* 1. Arrival */}
        <div data-chapter="0" className="chapter surface surface-plum">
          <div className="shell flex h-full min-h-[inherit] flex-col pb-20 pt-16 lg:pb-[5.5rem] lg:pt-20">
            <div data-slot className="relative flex min-h-52 flex-1 items-center justify-center">
              <Picture name="mixed" className="flat max-h-[45svh] w-full" />
            </div>
            <div className="stage-text grid items-end gap-x-10 gap-y-5 pt-4 lg:grid-cols-12">
              <h1 className="text-d-hero lg:col-span-7">Solutions, not just services</h1>
              <div className="lg:col-span-5">
                <p className="max-w-[32rem] text-lead text-lilac">
                  Mirasynt is a full-service IT company. Software, cloud, AI, design and support come from one team, and the job is done when your problem is solved.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
                  <Button href="/contact">Start a project</Button>
                  <Link href="/services" className="text-link py-2">See all {services.length} services</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="stage-corner bottom-4 left-5 hidden items-center gap-5 sm:left-8 lg:left-12 lg:[.has-table_&]:flex">
            <button type="button" data-build className="text-link min-h-11 text-left text-lilac hover:text-white">Put it together for me</button>
            <p data-build-say aria-live="polite" className="text-pista" />
          </div>
        </div>
        <Outline />

        {/* 2. It clicks */}
        <div data-chapter="1" className="chapter surface surface-plum">
          <div className="shell grid h-full min-h-[inherit] grid-rows-[1fr_auto] gap-x-10 pb-20 pt-16 lg:grid-cols-12 lg:grid-rows-1 lg:pt-24">
            <div data-slot className="relative flex min-h-52 items-center justify-center lg:order-2 lg:col-span-7">
              <Picture name="m" className="flat max-h-[50svh] w-full" />
            </div>
            <div className="stage-text self-center lg:order-1 lg:col-span-5">
              <h2 className="text-d-2">Eight skills, one team</h2>
              <p className="stage-hint mt-3 text-lilac lg:mt-5 lg:text-lg">A solution needs all of them. Take one out and see what happens.</p>
              <ul className="mt-3 grid grid-cols-2 gap-x-6 lg:mt-7 lg:max-w-md">
                {skills.map((s) => (
                  <li key={s.piece}>
                    <button type="button" data-skill={s.piece} data-without={s.without} aria-pressed="false" className="group flex min-h-11 w-full items-center gap-3 text-left text-lg font-bold lg:min-h-[3.25rem] lg:text-xl">
                      <Block id={s.piece} className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-aria-pressed:opacity-25 lg:h-12 lg:w-12" />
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

        {/* 3. Services, one group at a time */}
        <div data-chapter="2" className="chapter surface surface-indigo">
          <div className="shell grid h-full min-h-[inherit] grid-rows-[1fr_auto] gap-x-10 pb-20 pt-16 lg:grid-cols-12 lg:grid-rows-1 lg:pt-20">
            <div data-slot className="relative flex min-h-44 items-center justify-center lg:order-2 lg:col-span-6">
              <Picture name="globe" fit="stage" className="flat max-h-[50svh] w-full" />
            </div>
            <div className="stage-text self-center lg:order-1 lg:col-span-6">
              <h2 className="text-d-3 lg:text-d-2">Every IT service, from one company</h2>
              <div className="practices mt-4 lg:mt-8">
                {practices.map((p) => (
                  <div key={p.id} data-practice={p.id} data-lead={lead[p.id]} className="practice">
                    <h3><button type="button" data-practice-go className="min-h-9 text-left text-lg font-bold text-white lg:text-xl">{p.title}</button></h3>
                    <ul className="mt-1.5 flex flex-wrap gap-1.5 lg:block">
                      {servicesByPractice(p.id).map((s) => (
                        <li key={s.slug}>
                          <button type="button" data-service={s.picture} data-text={s.short} data-solved={s.solved} aria-pressed={s.picture === "globe"} className="service">
                            {s.title}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="answer mt-4 min-h-[9.5rem] max-w-xl border-t-2 border-white/20 pt-4 lg:mt-7 lg:min-h-[9rem]" aria-live="polite">
                <p data-service-text className="text-lg lg:text-xl">{services[0].short}</p>
                <p className="mt-1.5 text-lg text-pista lg:text-xl"><strong>Solved when</strong> <span data-service-solved>{services[0].solved}</span></p>
                {services.map((s) => (
                  <Link key={s.slug} data-service-link={s.picture} hidden={s.picture !== "globe"} href={`/services/${s.slug}`} className="text-link mt-1 inline-block py-2 [&[hidden]]:hidden">
                    See {s.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Cue to="#solutions" className="stage-corner stage-cue">Scroll to put it together</Cue>
        <button type="button" data-sound aria-pressed="true" className="stage-corner group bottom-4 right-24 hidden min-h-11 px-1 text-base text-lilac hover:text-white lg:[.has-table_&]:block">
          Sound <span className="group-aria-pressed:hidden">off</span><span className="hidden group-aria-pressed:inline">on</span>
        </button>
      </div>
    </section>
  );
}
