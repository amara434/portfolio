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
    "Versatile, results-driven full-stack developer with 2.5 years of experience — including 1.5 years focused on frontend and 1 year on backend — shipping scalable, high-performance web apps with React, Next.js, Node.js, PHP, and Laravel.",
  about:
    "I build scalable, high-performance web applications with modern stacks on the frontend (React.js, Next.js) and robust backends using Node.js, PHP, and Laravel, backed by SQL and MongoDB. I care about seamless user experiences and clear system architecture. I am pursuing a Bachelor of Science in Software Engineering at Virtual University of Pakistan (ongoing). I completed Intermediate (ICS) at Kallar Kahar Science College (2020–2021, 1060/1100) and Matriculation there (985/1100). I have completed a three-month web development internship, JavaScript problem-solving training, and self-paced frontend development with hands-on projects. I am open to remote and onsite roles, fluent in English and native in Urdu, and always eager to learn new technologies.",
  experience: [
    {
      role: "Frontend & Backend Developer",
      company: "Webtronix · Islamabad",
      period: "Apr 2025 — Present",
      points: [
        "Leading frontend development with React.js and Next.js while managing backend workflows.",
        "Deployed multiple platforms including TalkingMe, CocoCookies, and LMS (student and admin).",
        "Integrated full-stack solutions using Node.js, Laravel, SQL, and MongoDB.",
      ],
    },
    {
      role: "Frontend Developer",
      company: "Alpha Squad · Islamabad",
      period: "Jan 2024 — May 2025",
      points: [
        "Developed responsive web applications, improving performance by about 30%.",
        "Built reusable UI components, reducing development time by about 40%.",
        "Collaborated on backend modules in Node.js and Laravel for smooth data flow.",
      ],
    },
    {
      role: "Freelance UI / Frontend Developer",
      company: "Remote",
      period: "Jan 2023 — Dec 2023",
      points: [
        "Designed and developed high-converting landing pages and small-scale, UI-focused websites.",
        "Translated design mockups into responsive, pixel-perfect frontend code.",
        "Managed end-to-end client delivery for various web-based UI projects.",
      ],
    },
  ] satisfies ExperienceItem[],
  skills: [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React.js",
    "Next.js",
    "Tailwind CSS",
    "Node.js",
    "SQL",
    "MongoDB",
    "PgAdmin",
    "Figma",
    "Material UI",
    "Bootstrap",
    "Shadcn",
    "Git",
    "GitHub",
  ],
  projects: [
    {
      name: "TalkingMe",
      description:
        "Platform delivered at Webtronix — full-stack contribution with React/Next-style frontend and integrated backend workflows.",
      tech: ["React.js", "Next.js", "Node.js"],
      link: "https://talkingme.wtbyte.com/",
    },
    {
      name: "CocoCookies",
      description:
        "Client-facing web platform for CocoCookies (UK); responsive UI and reliable data flow across the stack.",
      tech: ["React.js", "Next.js", "Node.js", "Tailwind CSS"],
      link: "https://cococookies.co.uk/",
    },
    {
      name: "LMS Platform",
      description:
        "Learning management system with student portal and admin dashboard (admin: https://lms-admin.wtbyte.com/).",
      tech: ["React.js", "Next.js", "Node.js", "SQL", "MongoDB"],
      link: "https://lms.wtbyte.com/",
    },
    {
      name: "Imlands",
      description:
        "Web application deployed on Webtronix infrastructure; end-to-end feature work on frontend and backend integration.",
      tech: ["React.js", "Next.js", "Node.js"],
      link: "https://ilmland.wtbyte.com/",
    },
    {
      name: "Apex — Trading Platform",
      description:
        "Trading platform UI and engineering contribution; performance-focused, data-heavy interface patterns.",
      tech: ["React.js", "Node.js"],
    },
    {
      name: "Monkey Tilt",
      description:
        "Live product work on a public-facing platform; emphasis on polished UX, responsive layouts, and stable integrations.",
      tech: ["React.js", "Next.js", "Tailwind CSS"],
      link: "https://www.monkeytilt.com/",
    },
    {
      name: "Pip Arena — Trading Platform",
      description:
        "Trading-platform experience focused on dashboards, real-time-style views, and maintainable frontend architecture.",
      tech: ["React.js", "Node.js"],
    },
  ] as ProjectItem[],
  contact: {
    email: "uamara434@gmail.com",
    phone: "+92 3265589751",
    location: "Islamabad, Pakistan",
    linkedin: "https://www.linkedin.com/in/amara-siraj-74b961247/",
    github: "https://github.com/amara434",
    twitter: "",
  } satisfies ContactInfo,
  /** Set to your live site URL when deployed (used for Open Graph / metadata) */
  siteUrl: "",
};
