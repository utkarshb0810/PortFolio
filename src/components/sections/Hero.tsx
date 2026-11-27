"use client";

import { motion } from "framer-motion";
import { CodePanel } from "@/components/hero/CodePanel";
import { IconArrowRight, IconDownload } from "@/components/icons/Icons";
import { SocialLinks } from "@/components/site/SocialLinks";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/80">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at top right, var(--hero-glow), transparent 55%), radial-gradient(ellipse at top left, var(--hero-glow-secondary), transparent 50%), linear-gradient(to bottom, transparent, var(--background))",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.9]"
        style={{
          backgroundImage:
            "linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:gap-10 sm:px-8 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-12 lg:py-24">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-brand sm:mb-4 sm:text-xs"
          >
            Portfolio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="font-display text-[2.35rem] leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
          >
            {site.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-4 text-base text-muted sm:mt-5 sm:text-xl"
          >
            {site.headline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:mt-4 sm:text-base"
          >
            {site.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 bg-accent px-5 py-3 text-sm font-medium text-accent-foreground shadow-sm transition hover:opacity-90 sm:py-2.5"
            >
              View projects
              <IconArrowRight size={15} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center border border-border-strong bg-surface/80 px-5 py-3 text-sm text-foreground shadow-sm transition hover:border-brand hover:text-brand sm:py-2.5"
            >
              Contact
            </a>
            <a
              href={site.resumePath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-transparent px-5 py-2.5 text-sm text-muted underline-offset-4 transition hover:text-foreground hover:underline"
            >
              <IconDownload size={15} />
              Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-7 sm:mt-8"
          >
            <SocialLinks />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="min-w-0 lg:-mb-px lg:border-l lg:border-border/80"
        >
          <CodePanel />
        </motion.div>
      </div>
    </section>
  );
}
