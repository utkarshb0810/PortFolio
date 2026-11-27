import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";
import { fallbackProjects } from "../src/data/fallbackProjects";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL ?? "admin@utkarsh.dev";
  const password = process.env.ADMIN_PASSWORD ?? "changeme123";
  const passwordHash = await hash(password, 12);

  await prisma.user.upsert({
    where: { email },
    update: { passwordHash },
    create: { email, passwordHash },
  });

  for (const project of fallbackProjects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: {
        title: project.title,
        summary: project.summary,
        description: project.description,
        stack: project.stack,
        liveUrl: project.liveUrl,
        githubUrl: project.githubUrl,
        imageUrl: project.imageUrl,
        featured: project.featured,
        order: project.order,
        published: project.published,
      },
      create: {
        slug: project.slug,
        title: project.title,
        summary: project.summary,
        description: project.description,
        stack: project.stack,
        liveUrl: project.liveUrl,
        githubUrl: project.githubUrl,
        imageUrl: project.imageUrl,
        featured: project.featured,
        order: project.order,
        published: project.published,
      },
    });
  }

  console.log(`Seeded admin (${email}) and ${fallbackProjects.length} projects.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
