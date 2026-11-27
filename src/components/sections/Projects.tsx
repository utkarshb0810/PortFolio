"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { IconArrowRight, IconExternal, IconGithub } from "@/components/icons/Icons";
import { ProjectPreview } from "@/components/sections/ProjectPreview";
import type { ProjectRecord } from "@/data/fallbackProjects";

type ProjectsProps = {
  projects: ProjectRecord[];
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.06 + i * 0.08,
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function Projects({ projects }: ProjectsProps) {
  const reduce = useReducedMotion();

  return (
    <section id="projects" className="border-b border-border/80">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground sm:text-xs">
            Projects
          </p>
          <h2 className="mt-3 font-display text-2xl tracking-tight text-foreground sm:text-4xl">
            Selected work
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
            Product-shaped builds with clear stack choices and measurable outcomes.
          </p>
        </Reveal>

        <div className="mt-8 grid max-w-xl grid-cols-1 gap-3 sm:mt-10 sm:max-w-3xl sm:grid-cols-2 sm:gap-4">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              custom={index}
              initial={reduce ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={cardVariants}
              whileHover={reduce ? undefined : { y: -4 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-sm"
            >
              <Link href={`/projects/${project.slug}`} className="block focus:outline-none">
                {project.imageUrl ? (
                  <div className="relative h-28 overflow-hidden border-b border-border sm:h-36">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.imageUrl}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <ProjectPreview slug={project.slug} title={project.title} index={index} />
                )}

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg tracking-tight text-foreground sm:text-xl">
                      {project.title}
                    </h3>
                    {project.featured ? (
                      <span className="shrink-0 border border-border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-subtle">
                        Featured
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="border border-border px-1.5 py-0.5 font-mono text-[10px] text-subtle"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 3 ? (
                      <span className="border border-border px-1.5 py-0.5 font-mono text-[10px] text-subtle">
                        +{project.stack.length - 3}
                      </span>
                    ) : null}
                  </div>
                </div>
              </Link>

              <div className="mt-auto flex flex-wrap items-center gap-1.5 border-t border-border/80 px-2.5 py-2 sm:px-3">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex min-h-8 items-center gap-1 rounded-full border border-sky-500/30 bg-sky-500/12 px-2.5 py-1 text-xs text-sky-800 transition-colors hover:border-sky-500/55 hover:bg-sky-500/20 dark:text-sky-300 sm:text-sm"
                >
                  Details
                  <IconArrowRight
                    size={13}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-8 items-center gap-1 rounded-full border border-teal-500/30 bg-teal-500/12 px-2.5 py-1 text-xs text-teal-800 transition-colors hover:border-teal-500/55 hover:bg-teal-500/20 dark:text-teal-300 sm:text-sm"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <IconGithub size={13} />
                    Code
                  </a>
                ) : null}
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-8 items-center gap-1 rounded-full border border-blue-500/30 bg-blue-500/12 px-2.5 py-1 text-xs text-blue-700 underline-offset-2 transition-colors hover:border-blue-500/55 hover:bg-blue-500/20 hover:underline dark:text-blue-400 sm:text-sm"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <IconExternal size={13} />
                    Live
                  </a>
                ) : null}
              </div>

              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/25 to-transparent" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
