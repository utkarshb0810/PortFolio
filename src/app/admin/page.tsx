import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

async function DashboardStats() {
  await connection();
  const [projectCount, unreadCount, messageCount] = await Promise.all([
    prisma.project.count(),
    prisma.contactMessage.count({ where: { read: false } }),
    prisma.contactMessage.count(),
  ]);

  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-3">
      <Stat label="Projects" value={projectCount} href="/admin/projects" />
      <Stat label="Messages" value={messageCount} href="/admin/inbox" />
      <Stat label="Unread" value={unreadCount} href="/admin/inbox" />
    </div>
  );
}

export default function AdminHomePage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-5 sm:py-10">
      <h1 className="font-display text-3xl text-foreground">Dashboard</h1>
      <p className="mt-2 text-muted">Manage projects and contact inbox.</p>
      <Suspense fallback={<p className="mt-10 text-sm text-subtle">Loading stats…</p>}>
        <DashboardStats />
      </Suspense>
    </main>
  );
}

function Stat({ label, value, href }: { label: string; value: number; href: string }) {
  return (
    <Link href={href} className="border border-border p-5 transition hover:border-border-strong">
      <p className="font-mono text-xs uppercase tracking-wider text-subtle">{label}</p>
      <p className="mt-3 font-display text-3xl text-foreground">{value}</p>
    </Link>
  );
}
