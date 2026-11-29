// Who Leo is: experience, education, certifications, links.
// Also the source for docs/linkedin-notes.md.

import { asset } from "../lib/asset";

export const profile = {
  name: "Leonardo Rodovero",
  shortName: "Leo",
  title: "AI Engineer",
  location: "Copenhagen",
  email: "leonardo.rodo@outlook.it",
  photo: asset("profile/leonardo.webp"),
  resume: asset("Leonardo Rodovero - AI Engineer Resume.pdf"),
  links: {
    linkedin: "https://www.linkedin.com/in/leonardo-rodovero/",
    github: "https://github.com/LeoItaly",
  },
  headline: "I build custom AI agents that take the repetitive work off your team.",
  intro:
    "Applied AI engineer based in Copenhagen. I start with the problem, not the request: I sit with the people doing the work, design the solution, prototype in days and ship agents that connect the tools they already use.",
};

export interface Role {
  org: string;
  title: string;
  period: string;
  summary: string;
  link?: string;
}

export const experience: Role[] = [
  {
    org: "MagVenture",
    title: "AI Engineer",
    period: "2024 – present",
    summary:
      "An AI agent for each department's most repetitive work, from support replies to literature screening for regulatory reports, with a person approving every output, plus the company-wide ChatGPT Enterprise rollout with training and live demos. Joined as a student assistant in October 2024.",
    link: "/work/magventure",
  },
  {
    org: "CandidCheck",
    title: "Lead AI Engineer",
    period: "May 2026 – present",
    summary:
      "Built the hiring-test platform from zero: architecture, backend, EU infrastructure, AI features and the marketing site.",
    link: "/work/candidcheck",
  },
  {
    org: "Independent",
    title: "AI & web developer",
    period: "2025 – present",
    summary:
      "Websites, booking systems and AI assistants for small businesses in Italy, Denmark and Brazil.",
  },
  {
    org: "Solomon Learning Group",
    title: "Frontend developer (contract)",
    period: "Aug 2025",
    summary:
      "Redesigned the frontend of GoodClass.ai, an AI platform for teachers (React, TypeScript, Tailwind).",
  },
  {
    org: "Athme",
    title: "Software developer intern",
    period: "Feb – Sep 2025",
    summary:
      "Cross-platform features for a digital sports platform: React Native, Node.js, MongoDB and Firebase, including backend APIs and Firebase Auth.",
  },
];

export const education = [
  {
    org: "DTU – Technical University of Denmark",
    title: "MSc Human-Centered Artificial Intelligence",
    period: "2024 – 2026",
  },
  {
    org: "HKUST, Hong Kong",
    title: "Applied Generative AI summer programme",
    period: "2025",
  },
  {
    org: "Politecnico di Torino",
    title: "BSc Computer & Media Engineering",
    period: "2019 – 2022",
  },
];

export const certifications = [
  { issuer: "Anthropic", title: "Claude with the Anthropic API", date: "Apr 2026" },
  { issuer: "Anthropic", title: "Model Context Protocol: Advanced Topics", date: "Apr 2026" },
  { issuer: "Anthropic", title: "Claude Code in Action", date: "Mar 2026" },
  { issuer: "Anthropic", title: "Introduction to agent skills", date: "Mar 2026" },
  { issuer: "Anthropic", title: "Introduction to subagents", date: "Mar 2026" },
  { issuer: "Anthropic", title: "Introduction to Model Context Protocol", date: "Mar 2026" },
  { issuer: "DataCamp", title: "Associate AI Engineer for Developers", date: "Oct 2025" },
  { issuer: "DataCamp", title: "Associate AI Engineer for Data Scientists", date: "Oct 2025" },
  { issuer: "LangChain Academy", title: "Project: Deep Agents with LangGraph", date: "Sep 2025" },
];

export const capabilities = [
  {
    title: "Agents & LLMs",
    items: [
      "Claude API",
      "ChatGPT Enterprise & connectors",
      "MCP servers",
      "Claude Code skills & subagents",
      "OpenRouter",
      "Gemini",
      "Local models (Ollama, Whisper)",
      "LangGraph",
      "Agentic RAG",
      "Evals & LLM-as-judge",
    ],
  },
  {
    title: "Automation & integrations",
    items: [
      "Microsoft 365 & SharePoint",
      "WhatsApp Cloud API",
      "Telegram bots",
      "Zapier & Make",
      "Webhooks & public APIs",
      "Booking platforms (Bókun, Viator, GetYourGuide, Airbnb)",
      "Scraping & scheduled pipelines",
    ],
  },
  {
    title: "Product engineering",
    items: [
      "TypeScript & React",
      "Python & FastAPI",
      "PostgreSQL",
      "Astro",
      "Cloudflare Workers",
      "Fly.io",
      "Supabase",
      "React Native & Expo",
    ],
  },
];
