/** Site copy and profile — edit here to update the portfolio. */

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

export type ProjectItem = {
  name: string;
  description: string;
  tech: string[];
  link?: string;
  repo?: string;
};

export type ContactInfo = {
  email: string;
  phone?: string;
  location?: string;
  linkedin?: string;
  github?: string;
  twitter?: string;
};

export const portfolio = {
  /** Primary name shown across the site and in metadata */
  nameLatin: "Umm E Amara",
  title: "Full Stack Developer",
  tagline:
    "I design and build end-to-end web experiences — from polished interfaces to reliable APIs and data layers — with a focus on clarity, performance, and maintainable code.",
  about:
    "I am a full stack developer based in Islamabad, Pakistan, with a strong interest in modern JavaScript ecosystems and scalable application architecture. I enjoy translating product requirements into clean, testable software, collaborating closely on UX details, and continuously improving how systems behave in production. I am open to roles where I can contribute across the stack while growing with a thoughtful engineering team.",
  experience: [
    {
      role: "Full Stack Developer",
      company: "Independent practice & project-based work",
      period: "Ongoing",
      points: [
        "Architect and implement responsive web applications using React, Next.js, and Node.js, including authentication flows, RESTful integrations, and database-backed features.",
        "Own delivery from technical scoping through deployment, emphasizing code quality, documentation, and iterative refinement based on feedback.",
      ],
    },
    {
      role: "Software Developer",
      company: "Cross-functional collaboration (academic & self-directed)",
      period: "Previous",
      points: [
        "Built full stack modules spanning UI components, server logic, and persistence, strengthening fundamentals in HTML, CSS, TypeScript, and SQL.",
        "Practiced version control, code review habits, and structured problem solving in team-style and solo project settings.",
      ],
    },
  ] satisfies ExperienceItem[],
  skills: [
    "JavaScript / TypeScript",
    "React & Next.js",
    "Node.js",
    "REST APIs",
    "HTML & CSS / Tailwind CSS",
    "SQL & data modelling",
    "Git & collaborative workflows",
    "UI attention & accessibility awareness",
  ],
  projects: [
    {
      name: "Professional portfolio",
      description:
        "A production-style personal site built with Next.js and Tailwind CSS, featuring structured sections for experience, skills, and projects with a cohesive dark theme suitable for sharing with employers.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      name: "Full stack application toolkit",
      description:
        "Reusable patterns for client-side routing, form handling, API integration, and environment-based configuration — applied across practice projects to mirror real-world delivery expectations.",
      tech: ["React", "Node.js", "REST"],
    },
    {
      name: "API-driven dashboards (concept)",
      description:
        "Explorations in presenting operational data through clear layouts, loading states, and error handling so stakeholders can trust what they see on screen.",
      tech: ["TypeScript", "REST", "UI engineering"],
    },
  ] satisfies ProjectItem[],
  contact: {
    email: "uamara434@gmail.com",
    phone: "+92 3265589751",
    location: "Islamabad, Pakistan",
    linkedin: "",
    github: "",
    twitter: "",
  } satisfies ContactInfo,
  /** Set to your live site URL when deployed (used for Open Graph / metadata) */
  siteUrl: "",
} as const;
