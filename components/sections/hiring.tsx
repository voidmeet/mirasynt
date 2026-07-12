"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GlowCard } from "@/components/ui/glow-card";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { roles } from "@/data/roles";

const featured = roles.find((r) => r.featured)!;
const rest = roles.filter((r) => !r.featured);
const rowA = rest.slice(0, Math.ceil(rest.length / 2));
const rowB = rest.slice(Math.ceil(rest.length / 2));

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: typeof rest;
  reverse?: boolean;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className="flex w-max gap-3 py-1.5 [animation-play-state:running] group-hover:[animation-play-state:paused]"
        style={{
          animation: `marquee 34s linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {doubled.map((role, i) => (
          <div
            key={`${role.title}-${i}`}
            className="glass glass-hover flex shrink-0 items-center gap-2.5 rounded-full px-5 py-3 transition-transform hover:-translate-y-0.5 hover:ring-1 hover:ring-accent-blue/40"
          >
            <role.icon className="h-4 w-4 text-accent-violet" strokeWidth={1.5} />
            <span className="whitespace-nowrap text-sm text-ink-muted transition-colors group-hover:text-ink">
              {role.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hiring() {
  return (
    <section id="hiring" className="relative py-32">
      <div className="section-shell">
        <div className="mb-14 max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow mb-4"
          >
            We're Hiring
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl"
          >
            We're Looking for Exceptional Talent
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-ink-muted"
          >
            Join Mirasynt from Day One.
          </motion.p>
        </div>

        {/* Featured: Business Development Executive — the anchor hire */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mb-6"
        >
          <GlowCard tilt={false} className="!p-8 sm:!p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-signal-amber/10 blur-3xl" />
            <div className="relative flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
              <div>
                <span className="eyebrow mb-4 inline-block rounded-full border border-signal-amber/30 px-3 py-1 text-signal-amber">
                  Priority Role
                </span>
                <h3 className="max-w-md font-display text-2xl font-semibold text-ink sm:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
                  You'll own project acquisition across{" "}
                  <span className="text-ink">Upwork, Fiverr, LinkedIn</span> and{" "}
                  <span className="text-ink">cold email outreach</span> — turning
                  conversations into signed work from day one. Deep, proven
                  expertise in these channels is required, not optional.
                </p>
              </div>
              <MagneticButton href="mailto:mirasynt@gmail.com?subject=Application: Business Development Executive">
                Apply as BDE
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </GlowCard>
        </motion.div>

        {/* All other open roles — continuous marquee, pauses on hover */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="space-y-3"
        >
          <MarqueeRow items={rowA} />
          <MarqueeRow items={rowB} reverse />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10 text-sm text-ink-muted"
        >
          Don't see your exact role listed?{" "}
          <a
            href="mailto:mirasynt@gmail.com?subject=General Application"
            className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-accent-blue"
          >
            Send us your profile anyway.
          </a>
        </motion.div>
      </div>
    </section>
  );
}
