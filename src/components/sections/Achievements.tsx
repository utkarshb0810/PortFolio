"use client";

import { Reveal } from "@/components/motion/Reveal";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import {
  IconCheck,
  IconCodeforces,
  IconLeetcode,
  IconTrophy,
} from "@/components/icons/Icons";
import { achievements, type AchievementIcon } from "@/data/achievements";

const iconMap: Record<AchievementIcon, typeof IconTrophy> = {
  leetcode: IconLeetcode,
  codeforces: IconCodeforces,
  trophy: IconTrophy,
  check: IconCheck,
};

const metricColor: Record<AchievementIcon, string> = {
  leetcode: "text-amber-400",
  codeforces: "text-sky-400",
  trophy: "text-cyan-300",
  check: "text-emerald-400",
};

export function Achievements() {
  return (
    <section id="achievements" className="border-b border-border/80">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand sm:text-xs">
            Achievements
          </p>
          <h2 className="mt-3 font-display text-2xl tracking-tight text-foreground sm:text-4xl">
            Competitive edge
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
            Contest rankings and problem-solving volume that back up production engineering.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-5 lg:grid-cols-2">
          {achievements.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <Reveal key={item.title} delay={index * 0.04}>
                <div className="border border-border bg-surface p-4 shadow-sm sm:p-5">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-border bg-brand-soft text-brand dark:bg-transparent dark:text-muted">
                      <Icon size={15} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-base text-foreground sm:text-lg">{item.title}</h3>
                        {item.metric ? (
                          <p className="font-mono text-xs text-subtle">
                            <AnimatedCounter
                              value={item.metric.value}
                              prefix={item.metric.prefix}
                              suffix={item.metric.suffix}
                              className={`text-lg font-semibold sm:text-xl ${metricColor[item.icon]}`}
                            />{" "}
                            <span className="text-[10px] uppercase tracking-wider">
                              {item.metric.label}
                            </span>
                          </p>
                        ) : null}
                      </div>
                      <p className="mt-2 text-sm text-muted sm:text-base">{item.detail}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
