export type Service = {
  num: string;
  title: string;
  text: string;
  includes: string[];
};

// PLACEHOLDER copy — tune these to the services you actually want to sell.
export const services: Service[] = [
  {
    num: "01",
    title: "Full-stack web development",
    text: "End-to-end web apps built with React, Next.js and TypeScript — from the database up to a polished UI.",
    includes: ["Responsive, accessible front-ends", "Typed APIs and data layer", "Auth, payments, integrations"],
  },
  {
    num: "02",
    title: "MVP & product build",
    text: "Turn an idea into a shippable product fast, without painting you into a corner later.",
    includes: ["Scope and architecture", "Rapid iteration", "Production deploy from day one"],
  },
  {
    num: "03",
    title: "Technical consulting",
    text: "A second pair of senior eyes on architecture, code quality, or technical decisions.",
    includes: ["Architecture and code review", "Tech stack decisions", "Team and process guidance"],
  },
  {
    num: "04",
    title: "API & backend systems",
    text: "Reliable services that hold up under load and stay pleasant to build on.",
    includes: ["REST / GraphQL APIs", "Database design", "Caching, queues, background jobs"],
  },
  {
    num: "05",
    title: "Performance & rescue",
    text: "Slow app, flaky build, or a project that stalled? I get it moving again.",
    includes: ["Performance audits", "Refactors and clean-up", "Stuck-project recovery"],
  },
];
