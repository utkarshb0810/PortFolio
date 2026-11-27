export type AchievementIcon = "leetcode" | "codeforces" | "trophy" | "check";

export type Achievement = {
  title: string;
  detail: string;
  icon: AchievementIcon;
  metric?: {
    value: number;
    suffix?: string;
    prefix?: string;
    label: string;
  };
};

export const achievements: Achievement[] = [
  {
    title: "LeetCode Knight",
    detail:
      "Highest contest rank of 988 / 22,215 in Biweekly Contest 105.",
    icon: "leetcode",
    metric: { value: 1870, suffix: "+", label: "rating" },
  },
  {
    title: "Problems solved",
    detail: "Across LeetCode, GeeksforGeeks, and Codeforces.",
    icon: "check",
    metric: { value: 1500, suffix: "+", label: "problems" },
  },
  {
    title: "Codeforces Pupil",
    detail: "Consistent competitive programming practice.",
    icon: "codeforces",
    metric: { value: 1200, suffix: "+", label: "rating" },
  },
  {
    title: "CodeKaze 2023",
    detail: "2nd in college among 40,000+ participants (Coding Ninjas).",
    icon: "trophy",
    metric: { value: 1732, prefix: "AIR ", label: "rank" },
  },
];

export const education = {
  school: "Indian Institute of Information Technology Ranchi",
  degree: "Bachelor of Technology in Electronics and Communication Engineering",
  location: "Ranchi, Jharkhand",
  period: "2020 – 2024",
  cgpa: "8.83 CGPA",
} as const;
