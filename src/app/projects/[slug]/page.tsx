import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { IconExternal, IconGithub } from "@/components/icons/Icons";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { getProjectBySlug } from "@/lib/projects";

async function ProjectContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <main className="mx-auto max-w-3xl flex-1 px-4 py-12 sm:px-8 sm:py-16">
      <Link href="/#projects" className="font-mono text-xs text-subtle hover:text-muted">
        ← Projects
      </Link>
      <h1 className="mt-6 font-display text-3xl tracking-tight text-foreground sm:text-5xl">
        {project.title}
      </h1>
      <p className="mt-4 text-lg text-muted">{project.summary}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="border border-border px-2.5 py-1 font-mono text-xs text-muted"
          >
            {tech}
          </span>
        ))}
      </div>
      <div className="mt-10 whitespace-pre-wrap text-base leading-relaxed text-muted">
        {project.description}
      </div>
      <div className="mt-10 flex gap-4 text-sm">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-foreground underline-offset-4 hover:underline"
          >
            <IconExternal size={14} />
            Live demo
          </a>
        ) : null}
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-muted underline-offset-4 hover:underline"
          >
            <IconGithub size={14} />
            Source
          </a>
        ) : null}
      </div>
    </main>
  );
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <Header />
      <Suspense
        fallback={
          <main className="mx-auto max-w-3xl flex-1 px-5 py-16 text-subtle sm:px-8">
            Loading project…
          </main>
        }
      >
        <ProjectContent params={params} />
      </Suspense>
      <Footer />
    </>
  );
}
