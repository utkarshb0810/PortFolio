import { Reveal } from "@/components/motion/Reveal";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="border-b border-border/80">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand sm:text-xs">
            Experience
          </p>
          <h2 className="mt-3 font-display text-2xl tracking-tight text-foreground sm:text-4xl">
            Building production backends
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
            SDE-1 roles spanning booking systems, NestJS APIs, and low-code platforms.
          </p>
        </Reveal>

        <div className="relative mt-8 sm:mt-12">
          <div
            aria-hidden
            className="absolute bottom-2 left-[7px] top-2 w-px bg-border sm:left-[9px]"
          />

          <div className="space-y-0">
            {experience.map((item, index) => (
              <Reveal key={item.company} delay={index * 0.05}>
                <article className="relative grid gap-4 py-8 pl-8 sm:gap-6 sm:py-10 sm:pl-10 lg:grid-cols-[220px_1fr]">
                  <span
                    aria-hidden
                    className={`absolute left-0 top-9 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-surface sm:top-11 sm:h-5 sm:w-5 ${
                      index === 0
                        ? "border-brand shadow-[0_0_0_3px_var(--brand-soft)]"
                        : "border-border-strong"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2 ${
                        index === 0 ? "bg-brand" : "bg-border-strong"
                      }`}
                    />
                  </span>

                  <div>
                    <p className="font-mono text-[11px] text-subtle sm:text-xs">
                      {item.start} — {item.end}
                    </p>
                    <h3 className="mt-2 text-lg text-foreground sm:text-xl">{item.company}</h3>
                    <p className="mt-1 text-sm text-muted">{item.role}</p>
                    <p className="mt-1 text-sm text-subtle">{item.location}</p>
                  </div>

                  <div>
                    <ul className="space-y-3 text-sm text-muted sm:text-base">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 leading-relaxed">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand/70" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-cyan-500/35 bg-cyan-500/12 px-2.5 py-1 font-mono text-[11px] text-cyan-300 sm:text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
