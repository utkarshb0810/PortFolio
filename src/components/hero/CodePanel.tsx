"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { codeSnippets } from "@/data/codeSnippets";

export function CodePanel() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [visibleChars, setVisibleChars] = useState(0);
  const snippet = codeSnippets[index]!;
  const fullText = useMemo(() => snippet.lines.join("\n"), [snippet]);

  useEffect(() => {
    if (reduce) {
      setVisibleChars(fullText.length);
      return;
    }

    setVisibleChars(0);
    let i = 0;
    const timer = window.setInterval(() => {
      i += 2;
      setVisibleChars(Math.min(i, fullText.length));
      if (i >= fullText.length) {
        window.clearInterval(timer);
      }
    }, 16);

    return () => window.clearInterval(timer);
  }, [fullText, reduce]);

  useEffect(() => {
    if (reduce) return;
    const swap = window.setTimeout(() => {
      setIndex((prev) => (prev + 1) % codeSnippets.length);
    }, Math.max(3800, fullText.length * 18 + 1600));
    return () => window.clearTimeout(swap);
  }, [fullText, reduce, index]);

  const shown = fullText.slice(0, visibleChars);
  const lines = shown.split("\n");

  return (
    <div className="relative h-full min-h-[260px] w-full min-w-0 overflow-hidden border border-border bg-surface shadow-sm sm:min-h-[320px] lg:min-h-[420px]">
      <div className="flex items-center gap-2 border-b border-border bg-brand-soft/30 px-3 py-2.5 dark:bg-transparent sm:px-4 sm:py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
        <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
        <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
        <AnimatePresence mode="wait">
          <motion.span
            key={snippet.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="ml-2 truncate font-mono text-[11px] text-subtle sm:ml-3 sm:text-xs"
          >
            {snippet.filename}
          </motion.span>
        </AnimatePresence>
      </div>

      <pre className="max-h-[280px] overflow-x-auto overflow-y-hidden p-3 font-mono text-[12px] leading-5 text-muted sm:max-h-none sm:overflow-hidden sm:p-5 sm:text-[13px] sm:leading-6 lg:text-sm">
        <code className="block min-w-0">
          {lines.map((line, lineIndex) => (
            <motion.div
              key={`${snippet.id}-${lineIndex}`}
              className="flex gap-3 sm:gap-4"
              initial={false}
              animate={{
                backgroundColor:
                  lineIndex === lines.length - 1 && visibleChars < fullText.length
                    ? "var(--code-line)"
                    : "rgba(0,0,0,0)",
              }}
            >
              <span className="w-5 shrink-0 select-none text-right text-subtle sm:w-6">
                {lineIndex + 1}
              </span>
              <span className="min-w-0 whitespace-pre-wrap break-all text-foreground/90">
                {highlightLine(line)}
                {lineIndex === lines.length - 1 && visibleChars < fullText.length ? (
                  <span className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 animate-pulse bg-success sm:h-4" />
                ) : null}
              </span>
            </motion.div>
          ))}
        </code>
      </pre>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 sm:h-16"
        style={{
          background: "linear-gradient(to top, var(--surface), transparent)",
        }}
      />
    </div>
  );
}

function highlightLine(line: string) {
  if (!line) return "\u00A0";

  if (line.startsWith("$ ")) {
    return (
      <>
        <span className="text-success">$</span>
        <span className="text-sky-700 dark:text-sky-300/90">{line.slice(1)}</span>
      </>
    );
  }

  const kv = line.match(/^([a-z_]+:)(\s+)(.*)$/);
  if (kv) {
    const [, key, spaces, value] = kv;
    return (
      <>
        <span className="text-subtle">{key}</span>
        <span>{spaces}</span>
        <span className={value.includes("✓") ? "text-success" : "text-foreground"}>
          {value}
        </span>
      </>
    );
  }

  return <span>{line}</span>;
}
