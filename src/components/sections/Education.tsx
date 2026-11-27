import { Reveal } from "@/components/motion/Reveal";
import { IconGraduation } from "@/components/icons/Icons";
import { education } from "@/data/achievements";

export function Education() {
  return (
    <section id="education" className="border-b border-border/80">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand sm:text-xs">
            Education
          </p>
          <h2 className="mt-3 font-display text-2xl tracking-tight text-foreground sm:text-4xl">
            Academic foundation
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
          B.Tech graduate with a strong CGPA, solid technical fundamentals, and hands-on software development experience.
          </p>
        </Reveal>

        <Reveal className="mt-8 sm:mt-10" delay={0.05}>
          <article className="overflow-hidden rounded-xl border border-border bg-surface/50 shadow-sm">
            <div className="flex flex-col gap-6 p-5 sm:flex-row sm:items-stretch sm:gap-8 sm:p-7">
              <div className="flex shrink-0 items-start gap-4 sm:w-16 sm:flex-col sm:items-center sm:justify-center sm:border-r sm:border-border sm:pr-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-cyan-500/35 bg-cyan-500/12 text-cyan-300">
                  <IconGraduation size={22} />
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display text-xl tracking-tight text-foreground sm:text-2xl">
                      {education.school}
                    </h3>
                    <p className="mt-2 text-sm text-muted sm:text-base">{education.degree}</p>
                  </div>
                  <div className="rounded-lg border border-amber-500/35 bg-amber-500/12 px-3 py-2 text-right">
                    <p className="font-mono text-xl font-semibold text-amber-300 sm:text-2xl">
                      8.83
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-amber-300/80">
                      CGPA
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-md border border-cyan-500/35 bg-cyan-500/12 px-2.5 py-1 font-mono text-[11px] text-cyan-300 sm:text-xs">
                    {education.period}
                  </span>
                  <span className="rounded-md border border-cyan-500/35 bg-cyan-500/12 px-2.5 py-1 font-mono text-[11px] text-cyan-300 sm:text-xs">
                    {education.location}
                  </span>
                  <span className="rounded-md border border-cyan-500/35 bg-cyan-500/12 px-2.5 py-1 font-mono text-[11px] text-cyan-300 sm:text-xs">
                    B.Tech · ECE
                  </span>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
