import {
  IconCodeforces,
  IconGithub,
  IconLeetcode,
  IconLinkedin,
  IconMail,
} from "@/components/icons/Icons";
import { site } from "@/data/site";

const socials = [
  { href: site.links.github, label: "GitHub", Icon: IconGithub },
  { href: site.links.linkedin, label: "LinkedIn", Icon: IconLinkedin },
  { href: site.links.leetcode, label: "LeetCode", Icon: IconLeetcode },
  { href: site.links.codeforces, label: "Codeforces", Icon: IconCodeforces },
  { href: `mailto:${site.email}`, label: "Email", Icon: IconMail },
] as const;

type SocialLinksProps = {
  className?: string;
  showLabels?: boolean;
};

export function SocialLinks({ className = "", showLabels = false }: SocialLinksProps) {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {socials.map(({ href, label, Icon }) => {
        const external = !href.startsWith("mailto:");
        return (
          <a
            key={label}
            href={href}
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            aria-label={label}
            title={label}
            className={
              showLabels
                ? "inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-brand"
                : "inline-flex h-9 w-9 items-center justify-center border border-border-strong bg-surface text-muted shadow-sm transition-colors hover:border-brand hover:text-brand"
            }
          >
            <Icon size={15} />
            {showLabels ? <span>{label}</span> : null}
          </a>
        );
      })}
    </div>
  );
}
