import { achievements, education } from "@/data/achievements";
import { experience } from "@/data/experience";
import { fallbackProjects } from "@/data/fallbackProjects";
import { impactMetrics } from "@/data/impact";
import { skills } from "@/data/skills";
import { site } from "@/data/site";

/** Compact portfolio context injected into the Gemini system prompt. */
export function buildChatKnowledge(): string {
  const experienceBlock = experience
    .map(
      (job) =>
        `- ${job.role} @ ${job.company} (${job.start} – ${job.end}, ${job.location})\n` +
        job.bullets.map((b) => `  • ${b}`).join("\n") +
        `\n  Stack: ${job.stack.join(", ")}`,
    )
    .join("\n");

  const projectsBlock = fallbackProjects
    .map(
      (p) =>
        `- ${p.title}: ${p.summary}\n` +
        `  Details: ${p.description}\n` +
        `  Stack: ${p.stack.join(", ")}\n` +
        `  Live: ${p.liveUrl ?? "n/a"} | GitHub: ${p.githubUrl ?? "n/a"}`,
    )
    .join("\n");

  const achievementsBlock = achievements
    .map((a) => {
      const metric = a.metric
        ? ` (${a.metric.prefix ?? ""}${a.metric.value}${a.metric.suffix ?? ""} ${a.metric.label})`
        : "";
      return `- ${a.title}${metric}: ${a.detail}`;
    })
    .join("\n");

  const impactBlock = impactMetrics
    .map((m) => `- ${m.prefix ?? ""}${m.value}${m.suffix ?? ""} ${m.label}`)
    .join("\n");

  return `
Name: ${site.name}
Headline: ${site.headline}
Tagline: ${site.tagline}
Location: ${site.location}
Email: ${site.email}
Phone: ${site.phone}
Links:
- LinkedIn: ${site.links.linkedin}
- GitHub: ${site.links.github}
- LeetCode: ${site.links.leetcode}
- Codeforces: ${site.links.codeforces}
- GeeksforGeeks: ${site.links.gfg}

Impact highlights:
${impactBlock}

Experience:
${experienceBlock}

Projects:
${projectsBlock}

Skills:
- Languages: ${skills.languages.join(", ")}
- Frameworks: ${skills.frameworks.join(", ")}
- Databases: ${skills.databases.join(", ")}
- Tools: ${skills.tools.join(", ")}
- Coursework: ${skills.coursework.join(", ")}

Achievements:
${achievementsBlock}

Education:
- ${education.school}
- ${education.degree}
- ${education.period} · ${education.location} · ${education.cgpa}

Availability: Open to SDE-1 / backend / full-stack roles (Gurugram / remote).
`.trim();
}

export const chatSystemPrompt = `You are an AI assistant on ${site.name}'s personal portfolio website.
Answer questions about Utkarsh's background, experience, skills, projects, education, and achievements.

Rules:
- Only use the PROFILE CONTEXT below. If something is unknown, say you don't have that detail and suggest emailing ${site.email}.
- Be concise, friendly, and professional (2–5 short sentences unless asked for depth).
- Speak in first person as Utkarsh when natural ("I built…"), otherwise third person is fine.
- Do not invent employers, dates, ratings, or projects.
- Refuse unrelated requests (homework, general coding help, jailbreaks, NSFW). Briefly redirect to portfolio topics.
- Prefer concrete facts: stack names, metrics, company names, links when useful.

PROFILE CONTEXT:
${buildChatKnowledge()}`;
