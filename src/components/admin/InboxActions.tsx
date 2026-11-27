"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function InboxActions({ id, read }: { id: string; read: boolean }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function markRead() {
    setLoading(true);
    await fetch(`/api/admin/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read: !read }),
    });
    setLoading(false);
    router.refresh();
  }

  async function onDelete() {
    if (!confirm("Delete this message?")) return;
    setLoading(true);
    await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
    setLoading(false);
    router.refresh();
  }

  return (
    <div className="flex gap-3 text-sm">
      <button
        type="button"
        onClick={markRead}
        disabled={loading}
        className="text-muted hover:text-foreground disabled:opacity-60"
      >
        {read ? "Mark unread" : "Mark read"}
      </button>
      <button
        type="button"
        onClick={onDelete}
        disabled={loading}
        className="text-danger hover:opacity-80 disabled:opacity-60"
      >
        Delete
      </button>
    </div>
  );
}
