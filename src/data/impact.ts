export type ImpactMetric = {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
};

export const impactMetrics: ImpactMetric[] = [
  { value: 35, suffix: "%", label: "Faster loads" },
  { value: 1870, suffix: "+", label: "LeetCode rating" },
  { value: 1500, suffix: "+", label: "Problems solved" },
  { value: 1732, prefix: "AIR ", label: "CodeKaze rank" },
];
