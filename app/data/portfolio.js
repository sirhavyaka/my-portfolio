export const PROFILE = {
  name: "Chyavan P. Sharma",
  roleLine: "Cloud Test Intern at Aviatrix · B.Tech AI & ML at UVCE",
  statement:
    "Building reliable multi-cloud test systems, agentic AI workflows, and thoughtful web software.",
  location: "Bengaluru, India",
  email: "chyavansharma1@gmail.com",
  resumePath: "/Chyavan_Resume.pdf",
  portrait: "/img2.jpeg",
  portraitAlt: "Portrait of Chyavan P. Sharma",
};

export const SOCIAL_LINKS = [
  {
    id: "github",
    label: "GitHub",
    handle: "@sirhavyaka",
    href: "https://github.com/sirhavyaka",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "chyavan-p-sharma",
    href: "https://linkedin.com/in/chyavan-p-sharma",
  },
  {
    id: "email",
    label: "Email",
    handle: "chyavansharma1@gmail.com",
    href: "mailto:chyavansharma1@gmail.com",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@havyaka_1729",
    href: "https://instagram.com/havyaka_1729",
  },
  {
    id: "discord",
    label: "Discord",
    handle: "sir_havyaka",
    href: "https://discord.com/users/sir_havyaka",
  },
];

export const ABOUT_CONTENT = {
  summary:
    "I study Artificial Intelligence & Machine Learning at UVCE, Bengaluru, and work on software where reliability and clarity matter—from multi-cloud network validation to MCP-driven AI tools and full-stack web apps.",
  interests:
    "Off the clock, I follow motorsport and cars, read, game, watch anime and go on bike rides.",
};

export const EXPERIENCE = {
  role: "Intern: Cloud Test",
  organization: "Aviatrix",
  period: "Aug 2026 – Present",
  summary:
    "Multi-cloud end-to-end testing across AWS, Azure, GCP, and OCI using Terraform, Pytest, and GitHub Actions.",
  highlights: [
    "Built and aligned automated E2E test suites across major cloud providers, improving CI reliability.",
    "Collaborated on agentic AI workflows for automated test failure diagnosis and debugging.",
    "Migrated regression suites to automated CI pipelines, cutting testing time and cost by 20–30%.",
  ],
  stack: ["AWS", "Azure", "GCP", "OCI", "Terraform", "Pytest", "GitHub Actions"],
};

export const EDUCATION = [
  {
    degree: "B.Tech, Artificial Intelligence & Machine Learning",
    institution: "UVCE, Bengaluru",
    period: "2023 – Present",
    metric: "CGPA 8.89",
  },
  {
    degree: "Pre-University College (PCMC)",
    institution: "MES Chaitanya PU College, Sirsi",
    period: "2021 – 2023",
    metric: "94.8%",
  },
  {
    degree: "High School",
    institution: "Sirsi Lions English Medium High School",
    period: "2020 – 2021",
    metric: "97.4%",
  },
];

export const ACHIEVEMENTS = [
  "200+ problems solved on LeetCode",
  "Deen Dayal SPARSH Yojana Scholarship (India Post)",
  "2× AIR 4 in All India Maths Science Olympiad (AIMS)",
];

export const SKILL_GROUPS = [
  {
    id: "languages-web",
    title: "Languages & Web",
    items: [
      { id: "python", name: "Python" },
      { id: "js-ts", name: "JavaScript / TypeScript" },
      { id: "nextjs", name: "Next.js" },
      { id: "react", name: "React" },
      { id: "fastapi", name: "FastAPI" },
      { id: "tailwindcss", name: "Tailwind CSS" },
      { id: "sqlite", name: "SQLite3" },
    ],
  },
  {
    id: "cloud-infra",
    title: "Cloud & Infrastructure",
    items: [
      { id: "aws", name: "AWS" },
      { id: "azure", name: "Microsoft Azure" },
      { id: "gcp", name: "Google Cloud (GCP)" },
      { id: "oci", name: "Oracle Cloud (OCI)" },
      { id: "terraform", name: "Terraform" },
    ],
  },
  {
    id: "testing-cicd",
    title: "Testing & CI/CD",
    items: [
      { id: "pytest", name: "Pytest" },
      { id: "github-actions", name: "GitHub Actions" },
      { id: "qase", name: "Qase" },
    ],
  },
  {
    id: "ai-tools",
    title: "AI & Developer Tools",
    items: [
      { id: "mcp", name: "Model Context Protocol (MCP)" },
      { id: "agentic-ai", name: "Agentic AI" },
      { id: "git-github", name: "Git & GitHub" },
      { id: "vscode-cursor", name: "VS Code / Cursor" },
      { id: "coder", name: "Coder" },
    ],
  },
];

export const PROJECTS = [
  {
    id: "e2e-testing-infra",
    category: "Cloud & AI Infrastructure",
    title: "Automated End-to-End Testing Infrastructure",
    description:
      "AI-assisted test failure analysis pipeline featuring automatic retries, trace log diagnosis for root-cause context, and reusable GitHub Actions workflows for standardized CI reporting.",
    stack: ["Pytest", "Terraform", "GitHub Actions", "Qase", "Agentic AI"],
    href: null,
  },
  {
    id: "monday-bi-agent",
    category: "AI & Tool Integration",
    title: "Monday.com BI Agent using MCP",
    description:
      "Business intelligence platform that answers natural-language operational queries using live Monday.com workspace data fetched via the Model Context Protocol.",
    stack: ["MCP", "Agentic AI", "Business Intelligence"],
    href: "https://ai-agent-project-theta.vercel.app",
  },
  {
    id: "airbnb-clone",
    category: "Full-Stack Web",
    title: "Airbnb Clone",
    description:
      "Full-stack accommodation booking platform built for Scaler AI Labs' internship selection process, pairing Next.js and Tailwind CSS with FastAPI REST APIs and SQLite3 schemas.",
    stack: ["Next.js", "FastAPI", "SQLite3", "Tailwind CSS"],
    href: "https://chyavan-airbnb-clone.vercel.app",
  },
  {
    id: "appehuli-links",
    category: "Web Utility",
    title: "Appehuli Links",
    description:
      "Lightweight URL shortener created with Next.js and MongoDB for generating and sharing clean, compact links.",
    stack: ["Next.js", "MongoDB"],
    href: "https://appehuli-links.vercel.app",
  },
  {
    id: "havya-kaavya",
    category: "Cultural Archive",
    title: "Havya Kaavya",
    description:
      "Web platform for streaming and downloading Havyaka Bhajans and exploring Havyaka cultural heritage.",
    stack: ["Web App", "Audio Streaming"],
    href: "https://havyakaavya.vercel.app",
  },
];
