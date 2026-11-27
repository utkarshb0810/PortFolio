import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { projectSchema } from "@/lib/validations";

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const projects = await prisma.project.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json(projects);
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const stack =
    typeof body.stack === "string"
      ? body.stack
          .split(",")
          .map((s: string) => s.trim())
          .filter(Boolean)
      : body.stack;

  const parsed = projectSchema.safeParse({ ...body, stack });
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 },
    );
  }

  const data = parsed.data;
  const project = await prisma.project.create({
    data: {
      title: data.title,
      slug: data.slug,
      summary: data.summary,
      description: data.description,
      stack: data.stack,
      liveUrl: data.liveUrl || null,
      githubUrl: data.githubUrl || null,
      imageUrl: data.imageUrl || null,
      featured: data.featured,
      order: data.order,
      published: data.published,
    },
  });

  return NextResponse.json(project, { status: 201 });
}
