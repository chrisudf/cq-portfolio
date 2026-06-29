export type Project = {
  slug: string;
  name: string;
  meta: string;
  summary: string;
  problem: string;
  solution: string;
  result: string;
  tech: string[];
  link?: string;
};

// PLACEHOLDER case studies — replace with 2-4 real projects (problem → solution → result).
export const projects: Project[] = [
  {
    slug: "realtime-dashboard",
    name: "Realtime trading dashboard",
    meta: "2024 · Freelance",
    summary: "A low-latency dashboard streaming market and portfolio data.",
    problem: "Client needed sub-second updates across thousands of tickers.",
    solution: "WebSocket pipeline, virtualized UI, and a Redis cache layer.",
    result: "P95 render under 80ms; 4x more concurrent users.",
    tech: ["Next.js", "TypeScript", "WebSockets", "Redis", "Postgres"],
    link: "#",
  },
  {
    slug: "saas-mvp",
    name: "Two-week SaaS MVP",
    meta: "2024 · Contract",
    summary: "Launched a subscription SaaS from zero in 14 days.",
    problem: "Founder needed something real to show investors, fast.",
    solution: "Next.js + Stripe + Postgres, deployed on Vercel.",
    result: "Closed first paying customers within a month.",
    tech: ["Next.js", "Stripe", "Prisma", "Vercel"],
    link: "#",
  },
  {
    slug: "legacy-rescue",
    name: "Legacy app rescue",
    meta: "2023 · Consulting",
    summary: "Rescued a stalled React codebase and got it shipping.",
    problem: "Team was blocked by a brittle, untested front-end.",
    solution: "Incremental TypeScript migration, test suite, and CI.",
    result: "Cut build times 60%; team shipping weekly again.",
    tech: ["React", "TypeScript", "Vitest", "GitHub Actions"],
    link: "#",
  },
];
