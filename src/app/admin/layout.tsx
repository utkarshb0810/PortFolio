import { Suspense } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { AdminProviders } from "@/components/admin/Providers";
import { auth } from "@/lib/auth";

export const instant = false;

async function AdminShell({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const isAuthed = Boolean(session?.user);

  return (
    <AdminProviders session={session}>
      <div className="min-h-screen bg-background text-foreground">
        {isAuthed ? <AdminNav /> : null}
        {children}
      </div>
    </AdminProviders>
  );
}



export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-background text-subtle">
          Loading…
        </div>
      }
    >
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
