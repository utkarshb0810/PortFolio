import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { projectSchema } from "@/lib/validations";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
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
  const project = await prisma.project.update({
    where: { id },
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

  return NextResponse.json(project);
}

export async function DELETE(_request: Request, context: RouteContext) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  await prisma.project.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
