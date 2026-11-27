import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { DeleteProjectButton } from "@/components/admin/ProjectActions";
import { prisma } from "@/lib/prisma";

async function ProjectsList() {
  await connection();
  const projects = await prisma.project.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
  });

  return (
    <div className="mt-10 divide-y divide-border border-y border-border">
      {projects.map((project) => (
        <div
          key={project.id}
          className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="text-lg text-foreground">{project.title}</p>
            <p className="mt-1 font-mono text-xs text-subtle">
              /{project.slug} · order {project.order} ·{" "}
              {project.published ? "published" : "hidden"}
              {project.featured ? " · featured" : ""}
            </p>
          </div>
          <div className="flex gap-4">
            <Link
              href={`/admin/projects/${project.id}/edit`}
              className="text-sm text-muted hover:text-foreground"
            >
              Edit
            </Link>
            <DeleteProjectButton id={project.id} />
          </div>
        </div>
      ))}
      {projects.length === 0 ? (
        <p className="py-8 text-sm text-subtle">No projects yet.</p>
      ) : null}
    </div>
  );
}

export default function AdminProjectsPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-5 sm:py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl text-foreground sm:text-3xl">Projects</h1>
          <p className="mt-2 text-sm text-muted sm:text-base">Create, edit, publish, and reorder.</p>
        </div>
        <Link
          href="/admin/projects/new"
          className="inline-flex items-center justify-center bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground hover:opacity-90 sm:py-2"
        >
          New project
        </Link>
      </div>

      <Suspense fallback={<p className="mt-10 text-sm text-subtle">Loading projects…</p>}>
        <ProjectsList />
      </Suspense>
    </main>
  );
}
