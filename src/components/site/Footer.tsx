import { SocialLinks } from "@/components/site/SocialLinks";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© 2026 {site.name}</p>
        <SocialLinks className="gap-x-4 gap-y-2" showLabels />
      </div>
    </footer>
  );
}
