import { ProjectForm } from "@/components/admin/ProjectForm";

export default function NewProjectPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-5 sm:py-10">
      <h1 className="font-display text-3xl text-foreground">New project</h1>
      <div className="mt-8">
        <ProjectForm />
      </div>
    </main>
  );
}
