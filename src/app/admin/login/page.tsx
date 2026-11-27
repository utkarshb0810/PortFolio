"use client";

import { FormEvent, Suspense, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
// import { ThemeToggle } from "@/components/theme/ThemeToggle";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Invalid email or password.");
      return;
    }

    const callback = searchParams.get("callbackUrl") || "/admin";
    router.push(callback);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4">
      <label className="block">
        <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-subtle">
          Email
        </span>
        <input
          name="email"
          type="email"
          required
          className="w-full border border-border bg-transparent px-3 py-2.5 text-foreground outline-none focus:border-border-strong"
        />
      </label>
      <label className="block">
        <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-subtle">
          Password
        </span>
        <input
          name="password"
          type="password"
          required
          className="w-full border border-border bg-transparent px-3 py-2.5 text-foreground outline-none focus:border-border-strong"
        />
      </label>
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground hover:opacity-90 disabled:opacity-60"
      >
        {loading ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center px-5">
      {/* <div className="absolute right-5 top-5">
        <ThemeToggle />
      </div> */}
      <div className="w-full max-w-sm">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">Admin</p>
        <h1 className="mt-3 font-display text-3xl text-foreground">Sign in</h1>
        <Suspense fallback={<p className="mt-8 text-sm text-subtle">Loading…</p>}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
