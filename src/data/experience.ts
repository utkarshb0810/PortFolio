export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
  stack: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "GrowthJockey",
    role: "Software Engineer (SDE-1)",
    location: "Gurugram, India",
    start: "Sep 2025",
    end: "Present",
    bullets: [
      "Developed backend APIs and integrated them within the frontend workflow using React Router v7.",
      "Built a complete Booking Module including end-to-end API development, database operations, and payment gateway integration for secure transactions.",
      "Optimized SQL queries, reducing page load time by approximately 35% and improving overall application performance.",
    ],
    stack: ["React Router v7", "SQL", "APIs", "Payments"],
  },
  {
    company: "Algorizz Technologies",
    role: "Software Engineer (SDE-1)",
    location: "Remote",
    start: "Jun 2025",
    end: "Jul 2025",
    bullets: [
      "Developed backend APIs for a mobile application using NestJS, Prisma, and PostgreSQL with clean architecture.",
      "Implemented Virtual Business Card and chat services — digital card sharing, replies, media attachments, and message deletion.",
      "Engineered a Connection Service on Amazon Neptune (GraphDB) for requests, blocks, and close connections.",
    ],
    stack: ["NestJS", "Prisma", "PostgreSQL", "Amazon Neptune"],
  },
  {
    company: "Brane Enterprises",
    role: "Associate Solution Leader (SDE-1)",
    location: "Hyderabad, India",
    start: "Jun 2024",
    end: "Mar 2025",
    bullets: [
      "Built a low-code/no-code platform with reusable components, empowering non-technical users to create web apps and cutting development time by 30%.",
      "Architected backend REST APIs for dealer management operations with efficiency and scalability in mind.",
      "Designed interactive, customizable UIs in React, improving engagement by 40%.",
    ],
    stack: ["React", "REST APIs", "Low-code"],
  },
];
