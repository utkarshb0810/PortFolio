export type ProjectRecord = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  stack: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  imageUrl: string | null;
  featured: boolean;
  order: number;
  published: boolean;
};

export const fallbackProjects: ProjectRecord[] = [
  {
    id: "seed-intervio",
    slug: "intervio",
    title: "Intervio",
    summary:
      "Full-stack AI interview prep — Gemini-generated questions from resumes and JD context, plus ATS-friendly resume export.",
    description:
      "Built with React, Node/Express, MongoDB, and Tailwind. Integrated Google Gemini for context-aware technical and behavioral questions. Custom resume generator structures ATS-friendly HTML and exports PDF via Puppeteer.",
    stack: ["React", "Node.js", "MongoDB", "Tailwind", "Gemini AI", "Puppeteer"],
    liveUrl: "https://interviewapp-lemon.vercel.app/",
    githubUrl: "https://github.com/utkarshb0810/InterviewApp",
    imageUrl: null,
    featured: true,
    order: 1,
    published: true,
  },
  {
    id: "seed-taskease",
    slug: "taskease",
    title: "TaskEase",
    summary:
      "Employee task management UI with assignment, status tracking, and Context API state — local-first productivity.",
    description:
      "React + Tailwind employee management system using local storage for persistence and Context API for state. Supports task assignment, status workflows, and an intuitive productivity-focused UI.",
    stack: ["React", "Tailwind CSS", "Context API", "localStorage"],
    liveUrl: "https://ems-app-three.vercel.app/",
    githubUrl: "https://github.com/utkarshb0810/EMSApp",
    imageUrl: null,
    featured: true,
    order: 2,
    published: true,
  },
];
