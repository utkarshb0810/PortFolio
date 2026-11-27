"use client";

import { Reveal } from "@/components/motion/Reveal";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { impactMetrics } from "@/data/impact";

export function ImpactStrip() {
  return (
    <section aria-label="Impact metrics" className="border-b border-border/80">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
        <Reveal>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border shadow-sm sm:grid-cols-4">
            {impactMetrics.map((metric) => (
              <div
                key={metric.label}
                className="bg-surface px-4 py-5 text-center sm:px-6 sm:py-6"
              >
                <p className="font-display text-2xl tracking-tight text-foreground sm:text-3xl">
                  <AnimatedCounter
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                  />
                </p>
                <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle sm:text-[11px]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
