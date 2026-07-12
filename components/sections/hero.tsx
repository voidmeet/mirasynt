"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center pt-24">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="section-shell w-full"
      >
        <motion.p variants={item} className="eyebrow mb-6">
          Mirasynt · Launching Soon
        </motion.p>

        <motion.h1
          variants={item}
          className="max-w-4xl text-6xl font-semibold leading-[0.98] tracking-tight text-ink glow-text sm:text-7xl lg:text-8xl"
        >
          Coming
          <br />
          <span className="bg-grad-converge bg-clip-text text-transparent">
            Soon.
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-8 max-w-xl text-lg text-ink-muted sm:text-xl"
        >
          We're building something extraordinary.
        </motion.p>

        <motion.p
          variants={item}
          className="mt-2 max-w-xl font-display text-xl text-ink sm:text-2xl"
        >
          Built to work as one.
        </motion.p>

        <motion.div variants={item} className="mt-12 flex flex-wrap items-center gap-4">
          <MagneticButton href="#hiring">
            Join Our Journey
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </MagneticButton>
          <MagneticButton href="#services" variant="ghost">
            See what we're building
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-9 w-6 justify-center rounded-full border border-line-strong">
          <motion.div
            animate={{ y: [2, 12, 2], opacity: [1, 0.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="mt-2 h-1.5 w-1.5 rounded-full bg-accent-blue"
          />
        </div>
      </motion.div>
    </section>
  );
}
