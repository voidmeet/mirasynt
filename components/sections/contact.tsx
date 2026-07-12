"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, Instagram, Twitter } from "lucide-react";
import { GlowCard } from "@/components/ui/glow-card";
import { CopyButton } from "@/components/ui/copy-button";

const socials = [
  { label: "LinkedIn", icon: Linkedin, href: "#" },
  { label: "GitHub", icon: Github, href: "#" },
  { label: "Instagram", icon: Instagram, href: "#" },
  { label: "X", icon: Twitter, href: "#" },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-32">
      <div className="section-shell">
        <div className="mb-14 max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow mb-4"
          >
            Get In Touch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl"
          >
            Let's Connect
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GlowCard className="h-full">
              <Mail className="h-6 w-6 text-accent-blue" strokeWidth={1.5} />
              <h3 className="mt-5 text-sm text-ink-muted">Email</h3>
              <a
                href="mailto:mirasynt@gmail.com"
                className="mt-1 block break-all font-display text-lg text-ink hover:text-accent-blue"
              >
                mirasynt@gmail.com
              </a>
              <div className="mt-4">
                <CopyButton value="mirasynt@gmail.com" label="email address" />
              </div>
            </GlowCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
          >
            <GlowCard className="h-full">
              <Phone className="h-6 w-6 text-accent-violet" strokeWidth={1.5} />
              <h3 className="mt-5 text-sm text-ink-muted">Phone</h3>
              <a
                href="tel:+917228880828"
                className="mt-1 block font-display text-lg text-ink hover:text-accent-violet"
              >
                +91 72288 80828
              </a>
              <div className="mt-4">
                <CopyButton value="+917228880828" label="phone number" />
              </div>
            </GlowCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
          >
            <GlowCard className="h-full">
              <Phone className="h-6 w-6 text-accent-cyan" strokeWidth={1.5} />
              <h3 className="mt-5 text-sm text-ink-muted">Phone</h3>
              <a
                href="tel:+919725976364"
                className="mt-1 block font-display text-lg text-ink hover:text-accent-cyan"
              >
                +91 97259 76364
              </a>
              <div className="mt-4">
                <CopyButton value="+919725976364" label="phone number" />
              </div>
            </GlowCard>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <div className="section-shell mt-24 border-t border-line pt-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <span className="font-display text-lg font-semibold text-ink">
              Mirasynt
            </span>
            <p className="mt-1 text-sm text-ink-muted">
              Built to work as one. © 2026 Mirasynt. All Rights Reserved.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
              >
                <s.icon className="h-4 w-4" strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
