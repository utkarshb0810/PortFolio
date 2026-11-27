import { Reveal } from "@/components/motion/Reveal";
import { skills } from "@/data/skills";

const groups = [
  {
    title: "Languages",
    items: skills.languages,
    pill: "border-teal-500/30 bg-teal-500/12 text-teal-800 hover:border-teal-500/55 hover:bg-teal-500/20 dark:text-teal-300",
  },
  {
    title: "Frameworks",
    items: skills.frameworks,
    pill: "border-sky-500/30 bg-sky-500/12 text-sky-800 hover:border-sky-500/55 hover:bg-sky-500/20 dark:text-sky-300",
  },
  {
    title: "Databases",
    items: skills.databases,
    pill: "border-emerald-500/30 bg-emerald-500/12 text-emerald-800 hover:border-emerald-500/55 hover:bg-emerald-500/20 dark:text-emerald-300",
  },
  {
    title: "Tools",
    items: skills.tools,
    pill: "border-amber-500/30 bg-amber-500/12 text-amber-900 hover:border-amber-500/55 hover:bg-amber-500/20 dark:text-amber-300",
  },
] as const;

export function Skills() {
  return (
    <section id="skills" className="border-b border-border/80">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand sm:text-xs">
            Skills
          </p>
          <h2 className="mt-3 font-display text-2xl tracking-tight text-foreground sm:text-4xl">
            Stack I ship with
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
            Strongest on TypeScript backends, React frontends, and SQL/NoSQL data layers.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-8 sm:mt-12 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-10">
          {groups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.05}>
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle sm:text-xs">
                  {group.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2 sm:mt-4">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`rounded-full border px-3 py-1.5 text-sm shadow-sm transition-colors ${group.pill}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
