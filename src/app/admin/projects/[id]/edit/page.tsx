import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { prisma } from "@/lib/prisma";

async function EditForm({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) notFound();
  return <ProjectForm project={project} />;
}

export default function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-5 sm:py-10">
      <h1 className="font-display text-3xl text-foreground">Edit project</h1>
      <div className="mt-8">
        <Suspense fallback={<p className="text-sm text-subtle">Loading…</p>}>
          <EditForm params={params} />
        </Suspense>
      </div>
    </main>
  );
}
