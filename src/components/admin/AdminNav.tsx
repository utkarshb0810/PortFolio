"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
// import { ThemeToggle } from "@/components/theme/ThemeToggle";

const links = [
  { href: "/admin", label: "Overview", match: (path: string) => path === "/admin" },
  {
    href: "/admin/projects",
    label: "Projects",
    match: (path: string) => path.startsWith("/admin/projects"),
  },
  {
    href: "/admin/inbox",
    label: "Inbox",
    match: (path: string) => path.startsWith("/admin/inbox"),
  },
] as const;

export function AdminNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-header backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3 sm:gap-6 sm:px-5 sm:py-0">
        <Link
          href="/admin"
          className="shrink-0 font-display text-sm font-semibold tracking-wide text-foreground sm:py-4"
        >
          Portfolio<span className="text-subtle"> / CMS</span>
        </Link>

        <nav className="hidden min-w-0 flex-1 items-stretch gap-1 sm:flex">
          {links.map((link) => {
            const active = link.match(pathname);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative inline-flex items-center px-3 py-4 text-sm transition-colors ${
                  active ? "text-foreground" : "text-subtle hover:text-muted"
                }`}
              >
                {link.label}
                {active ? (
                  <span className="absolute inset-x-2 bottom-0 h-px bg-foreground" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          {/* <ThemeToggle /> */}
          <Link
            href="/"
            className="hidden border border-border px-2.5 py-1.5 text-xs text-muted transition-colors hover:border-border-strong hover:text-foreground sm:inline-flex"
          >
            View site
          </Link>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="border border-border px-2.5 py-1.5 text-xs text-muted transition-colors hover:border-border-strong hover:text-foreground"
          >
            Sign out
          </button>
        </div>
      </div>

      <nav className="flex border-t border-border/80 sm:hidden">
        {links.map((link) => {
          const active = link.match(pathname);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`relative flex-1 px-2 py-3 text-center text-sm transition-colors ${
                active ? "text-foreground" : "text-subtle"
              }`}
            >
              {link.label}
              {active ? (
                <span className="absolute inset-x-4 bottom-0 h-px bg-foreground" />
              ) : null}
            </Link>
          );
        })}
        <Link
          href="/"
          className="relative flex-1 px-2 py-3 text-center text-sm text-subtle"
        >
          Site
        </Link>
      </nav>
    </header>
  );
}
