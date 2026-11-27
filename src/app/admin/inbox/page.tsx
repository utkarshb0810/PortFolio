import { Suspense } from "react";
import { connection } from "next/server";
import { InboxActions } from "@/components/admin/InboxActions";
import { prisma } from "@/lib/prisma";

async function Messages() {
  await connection();
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mt-10 divide-y divide-border border-y border-border">
      {messages.map((message) => (
        <article key={message.id} className="py-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-foreground">
                {message.name}{" "}
                <span className="text-subtle">&lt;{message.email}&gt;</span>
                {!message.read ? (
                  <span className="ml-2 font-mono text-[11px] uppercase text-success">New</span>
                ) : null}
              </p>
              <p className="mt-1 font-mono text-xs text-subtle">
                {message.createdAt.toLocaleString()}
              </p>
              <p className="mt-4 whitespace-pre-wrap text-muted">{message.message}</p>
            </div>
            <InboxActions id={message.id} read={message.read} />
          </div>
        </article>
      ))}
      {messages.length === 0 ? (
        <p className="py-8 text-sm text-subtle">Inbox is empty.</p>
      ) : null}
    </div>
  );
}

export default function InboxPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-5 sm:py-10">
      <h1 className="font-display text-3xl text-foreground">Inbox</h1>
      <p className="mt-2 text-muted">Messages from the contact form.</p>
      <Suspense fallback={<p className="mt-10 text-sm text-subtle">Loading inbox…</p>}>
        <Messages />
      </Suspense>
    </main>
  );
}
