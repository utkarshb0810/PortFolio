"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { IconMail, IconMapPin, IconPhone, IconSend } from "@/components/icons/Icons";
import { SocialLinks } from "@/components/site/SocialLinks";
import { site } from "@/data/site";

type Status = "idle" | "loading" | "success" | "error";

const fieldClass =
  "w-full rounded-md border border-border bg-surface px-3.5 py-3 text-base text-foreground outline-none transition placeholder:text-subtle/70 focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 sm:py-2.5";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { error?: string };

      if (!res.ok) {
        setStatus("error");
        setError(data.error ?? "Something went wrong.");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setError("Network error. Please try again.");
    }
  }

  return (
    <section id="contact" className="border-b border-border/80">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand sm:text-xs">
            Contact
          </p>
          <h2 className="mt-3 font-display text-2xl tracking-tight text-foreground sm:text-4xl">
            Let&apos;s build something
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
            Open to SDE-1 / backend roles and interesting product collaborations.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-10 sm:mt-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-12">
          <Reveal className="max-w-xl">
            <form
              onSubmit={onSubmit}
              className="space-y-5 rounded-xl border border-border bg-surface/40 p-4 shadow-sm sm:p-6"
            >
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
                <label className="block">
                  <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-subtle sm:text-xs">
                    Name
                  </span>
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className={fieldClass}
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-subtle sm:text-xs">
                    Email
                  </span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@company.com"
                    className={fieldClass}
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-subtle sm:text-xs">
                  Message
                  <span className="normal-case tracking-normal text-subtle/80">
                    Roles, collabs, or a quick hello
                  </span>
                </span>
                <textarea
                  name="message"
                  required
                  rows={6}
                  placeholder="What are you building?"
                  className={`${fieldClass} min-h-[140px] resize-y`}
                />
              </label>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-cyan-500 px-5 py-3 text-sm font-medium text-zinc-950 shadow-sm transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:py-2.5"
                >
                  {status === "loading" ? (
                    <span
                      className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-zinc-950/30 border-t-zinc-950"
                      aria-hidden
                    />
                  ) : (
                    <IconSend size={15} />
                  )}
                  {status === "loading" ? "Sending…" : "Send message"}
                </button>
                {/* <p className="font-mono text-[11px] text-subtle sm:text-xs">
                  Usually replies within a day
                </p> */}
              </div>

              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.p
                    key="ok"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-2.5 text-sm text-emerald-300"
                  >
                    Message sent. I&apos;ll get back to you soon.
                  </motion.p>
                ) : null}
                {status === "error" && error ? (
                  <motion.p
                    key="err"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-sm text-red-300"
                  >
                    {error}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </form>
          </Reveal>

          <Reveal className="space-y-6 lg:pt-1">
            <div className="rounded-xl border border-border bg-surface/40 p-4 sm:p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-subtle sm:text-xs">
                Direct
              </p>
              <div className="mt-4 space-y-4">
                <div className="flex items-start gap-3 text-sm text-muted">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                    <IconMail size={15} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-subtle">Email</p>
                    <a
                      href={`mailto:${site.email}`}
                      className="break-all text-foreground transition hover:text-cyan-300"
                    >
                      {site.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-sm text-muted">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                    <IconPhone size={15} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-subtle">Phone</p>
                    <a
                      href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}
                      className="text-foreground transition hover:text-cyan-300"
                    >
                      {site.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-sm text-muted">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                    <IconMapPin size={15} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-subtle">Location</p>
                    <p className="text-foreground">{site.location}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-subtle sm:text-xs">
                Elsewhere
              </p>
              <SocialLinks />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
