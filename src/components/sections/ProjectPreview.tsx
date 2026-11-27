"use client";

import { motion } from "framer-motion";

type ProjectPreviewProps = {
  slug: string;
  title: string;
  index: number;
};

export function ProjectPreview({ slug, title, index }: ProjectPreviewProps) {
  return (
    <div className="relative h-28 overflow-hidden border-b border-border bg-background sm:h-36">
      <div
        className="absolute inset-0"
        style={{
          background:
            index % 2 === 0
              ? "linear-gradient(160deg, var(--card-tint-a), transparent 55%), var(--background)"
              : "linear-gradient(160deg, var(--card-tint-b), transparent 55%), var(--background)",
        }}
      />

      <motion.div
        className="absolute inset-x-3 top-3 overflow-hidden rounded-lg border border-border bg-surface shadow-md sm:inset-x-4 sm:top-4"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.08 + index * 0.05, duration: 0.4 }}
      >
        <div className="flex items-center gap-1.5 border-b border-border px-2.5 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-border-strong" />
          <span className="h-1.5 w-1.5 rounded-full bg-border-strong" />
          <span className="h-1.5 w-1.5 rounded-full bg-border-strong" />
          <span className="ml-2 truncate font-mono text-[9px] text-subtle">
            {slug}.app
          </span>
        </div>

        {slug === "intervio" ? <IntervioMock /> : <TaskEaseMock />}
      </motion.div>

      <span className="absolute bottom-2 right-3 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
        0{index + 1}
      </span>
      <span className="sr-only">{title} preview</span>
    </div>
  );
}

function IntervioMock() {
  return (
    <div className="grid grid-cols-[0.9fr_1.1fr] gap-2 p-2.5">
      <div className="space-y-1.5">
        <div className="h-1.5 w-10 rounded-sm bg-brand/40" />
        <div className="h-8 rounded-md border border-border bg-brand-soft/50 dark:bg-background" />
        <div className="h-1.5 w-14 rounded-sm bg-border" />
        <div className="h-1.5 w-12 rounded-sm bg-border" />
      </div>
      <div className="space-y-1.5 rounded-md border border-border bg-background p-2">
        <div className="flex items-center justify-between">
          <div className="h-1.5 w-12 rounded-sm bg-brand/50" />
          <div className="h-3 w-8 rounded-sm bg-accent/80" />
        </div>
        <div className="h-1.5 w-full rounded-sm bg-border" />
        <div className="h-1.5 w-[80%] rounded-sm bg-border" />
        <div className="h-1.5 w-[60%] rounded-sm bg-border" />
        <div className="mt-1 flex gap-1">
          <div className="h-3 flex-1 rounded-sm bg-brand-soft dark:bg-border" />
          <div className="h-3 flex-1 rounded-sm bg-border" />
        </div>
      </div>
    </div>
  );
}

function TaskEaseMock() {
  return (
    <div className="space-y-1.5 p-2.5">
      <div className="flex items-center justify-between">
        <div className="h-1.5 w-14 rounded-sm bg-brand/50" />
        <div className="h-3 w-10 rounded-sm bg-accent/80" />
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {["Todo", "Doing", "Done"].map((col, i) => (
          <div key={col} className="rounded-md border border-border bg-background p-1.5">
            <div className="mb-1 h-1 w-8 rounded-sm bg-border" />
            <div className="space-y-1">
              <div className="h-4 rounded-sm bg-brand-soft/70 dark:bg-border" />
              {i < 2 ? <div className="h-4 rounded-sm bg-border/80" /> : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
