export type CodeSnippet = {
  id: string;
  filename: string;
  language: string;
  lines: string[];
};

export const codeSnippets: CodeSnippet[] = [
  {
    id: "profile",
    filename: "utkarsh@portfolio:~",
    language: "shell",
    lines: [
      "$ npx utkarsh --profile",
      "",
      "name:      Utkarsh Barnawal",
      "role:      SDE-1 · Backend & Full Stack",
      "focus:     APIs · Payments · GraphDB",
      "location:  Gurugram, India",
      "email:     utkarshbarnawal8@gmail.com",
      "",
      "status:    open to roles ✓",
    ],
  },
  {
    id: "contest",
    filename: "utkarsh@portfolio:~",
    language: "shell",
    lines: [
      "$ npx utkarsh --contest",
      "",
      "leetcode:   Knight · 1870+",
      "rank peak:  988 / 22,215 (Biweekly 105)",
      "solved:     1500+ problems",
      "codeforces: Pupil · 1200+",
      "codekaze:   AIR 1732 · College #2",
    ],
  },
  {
    id: "stack",
    filename: "utkarsh@portfolio:~",
    language: "shell",
    lines: [
      "$ npx utkarsh --stack",
      "",
      "now:       GrowthJockey · SDE-1",
      "building:  Booking + payment APIs",
      "impact:    ~35% faster page loads",
      "stack:     NestJS · React · Postgres",
      "also:      Prisma · Neptune · Next.js",
      "",
      "links:     GitHub · LinkedIn · LeetCode",
    ],
  },
];
