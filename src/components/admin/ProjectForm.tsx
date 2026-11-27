"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import type { ProjectRecord } from "@/data/fallbackProjects";

type ProjectFormProps = {
  project?: ProjectRecord;
};

export function ProjectForm({ project }: ProjectFormProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const payload = {
      title: String(formData.get("title") ?? ""),
      slug: String(formData.get("slug") ?? ""),
      summary: String(formData.get("summary") ?? ""),
      description: String(formData.get("description") ?? ""),
      stack: String(formData.get("stack") ?? ""),
      liveUrl: String(formData.get("liveUrl") ?? ""),
      githubUrl: String(formData.get("githubUrl") ?? ""),
      imageUrl: String(formData.get("imageUrl") ?? ""),
      order: Number(formData.get("order") ?? 0),
      featured: formData.get("featured") === "on",
      published: formData.get("published") === "on",
    };

    const res = await fetch(
      project ? `/api/admin/projects/${project.id}` : "/api/admin/projects",
      {
        method: project ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );

    const data = (await res.json()) as { error?: string };
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? "Save failed");
      return;
    }

    router.push("/admin/projects");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <Field label="Title" name="title" defaultValue={project?.title} required />
      <Field label="Slug" name="slug" defaultValue={project?.slug} required />
      <Field label="Summary" name="summary" defaultValue={project?.summary} required />
      <label className="block">
        <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-subtle">
          Description
        </span>
        <textarea
          name="description"
          required
          rows={6}
          defaultValue={project?.description}
          className="w-full border border-border bg-transparent px-3 py-2.5 text-foreground outline-none focus:border-border-strong"
        />
      </label>
      <Field
        label="Stack (comma-separated)"
        name="stack"
        defaultValue={project?.stack.join(", ")}
        required
      />
      <Field label="Live URL" name="liveUrl" defaultValue={project?.liveUrl ?? ""} />
      <Field label="GitHub URL" name="githubUrl" defaultValue={project?.githubUrl ?? ""} />
      <Field label="Image URL" name="imageUrl" defaultValue={project?.imageUrl ?? ""} />
      <Field
        label="Order"
        name="order"
        type="number"
        defaultValue={String(project?.order ?? 0)}
      />
      <div className="flex gap-6 text-sm text-muted">
        <label className="flex items-center gap-2">
          <input name="featured" type="checkbox" defaultChecked={project?.featured ?? false} />
          Featured
        </label>
        <label className="flex items-center gap-2">
          <input name="published" type="checkbox" defaultChecked={project?.published ?? true} />
          Published
        </label>
      </div>
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      <button
        type="submit"
        disabled={loading}
        className="bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground hover:opacity-90 disabled:opacity-60"
      >
        {loading ? "Saving…" : project ? "Update project" : "Create project"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  defaultValue,
  required,
  type = "text",
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-subtle">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        defaultValue={defaultValue}
        className="w-full border border-border bg-transparent px-3 py-2.5 text-foreground outline-none focus:border-border-strong"
      />
    </label>
  );
}
