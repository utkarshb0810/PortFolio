import { connection } from "next/server";
import { fallbackProjects, type ProjectRecord } from "@/data/fallbackProjects";
import { prisma } from "@/lib/prisma";

export async function getPublishedProjects(): Promise<ProjectRecord[]> {
  await connection();
  try {
    const projects = await prisma.project.findMany({
      where: { published: true },
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    });
    if (projects.length === 0) return fallbackProjects;
    return projects;
  } catch {
    return fallbackProjects;
  }
}

export async function getProjectBySlug(slug: string): Promise<ProjectRecord | null> {
  await connection();
  try {
    const project = await prisma.project.findFirst({
      where: { slug, published: true },
    });
    if (project) return project;
  } catch {
    // fall through to seed data
  }
  return fallbackProjects.find((p) => p.slug === slug) ?? null;
}
