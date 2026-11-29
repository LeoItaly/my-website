// Real-world work shown on the homepage and at /work/:slug.
// Single source of truth for the site AND the LinkedIn notes (docs/linkedin-notes.md).
// Copy rules: only verified facts; no client figures, prices or customer names.

import { asset } from "../lib/asset";

export type VisualKey =
  | "magventure-pipeline"
  | "magventure-screening"
  | "candidcheck-pipeline"
  | "vidapiena-chat"
  | "android-pipeline"
  | "reel-transcriber";

export interface WorkImage {
  src: string;
  alt: string;
  /** desktop = 16:10 browser capture, mobile = phone portrait */
  kind: "desktop" | "mobile";
  caption?: string;
  /** Intrinsic size when it isn't the default (1600x1000 desktop, 640x1386 mobile) */
  w?: number;
  h?: number;
}

export interface GalleryVisual {
  visual: VisualKey;
  caption: string;
}

export type GalleryItem = WorkImage | GalleryVisual;

export interface AiPoint {
  title: string;
  body: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  /** Short label shown above the title, e.g. "Product · Startup" */
  kind: string;
  /** One line for cards */
  tagline: string;
  /** Intro paragraph on the case-study page */
  summary: string;
  role: string;
  period: string;
  stack: string[];
  links: { label: string; href: string }[];
  cover: WorkImage | GalleryVisual;
  problem: string;
  built: string[];
  ai: AiPoint[];
  /** Heading for the AI section; defaults to "The AI part" */
  aiTitle?: string;
  process: string[];
  outcome: string[];
  credits?: string;
  gallery: GalleryItem[];
}

export const isVisual = (item: GalleryItem): item is GalleryVisual =>
  "visual" in item;

export const work: CaseStudy[] = [
  {
    slug: "candidcheck",
    title: "CandidCheck",
    kind: "Product · EU hiring-tech startup",
    tagline:
      "A technical hiring-test platform I built from zero: AI test builder, sandboxed code execution, live in the EU.",
    summary:
      "CandidCheck lets a recruiter send one link and see what a candidate can really do: multiple-choice, written and coding questions in 18 languages, scored by hidden tests, with opt-in integrity signals. I joined as the engineer and built the whole platform myself: architecture, backend, infrastructure, AI features and the marketing site.",
    role: "Lead AI Engineer · architecture, backend, infrastructure, AI",
    period: "May 2026 – present",
    stack: [
      "React 19",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Fly.io",
      "OpenRouter",
      "MCP",
      "Astro",
    ],
    links: [
      { label: "candidcheck.com", href: "https://candidcheck.com" },
    ],
    cover: {
      src: asset("work/candidcheck/cover.webp"),
      alt: "CandidCheck candidate report with score, skills breakdown and integrity panel (demo data)",
      kind: "desktop",
    },
    problem:
      "Small and mid-size European companies are priced out of the big screening tools, and they can't hand hiring decisions to a black-box AI. They needed something affordable, hosted in the EU and fair: AI that saves the recruiter time but never decides for them.",
    built: [
      "The candidate test in the browser: multiple-choice, written and coding questions. Python, JavaScript and SQL run in WebAssembly on the candidate's machine; compiled languages run on a sandboxed code runner in Frankfurt.",
      "The recruiter workspace: build tests, invite candidates, compare results and read scored reports with an integrity summary.",
      "Multi-tenant SaaS foundations: roles and permissions, 2FA, GDPR export and erase, signed webhooks, a public API, and Zapier, Make, Slack and ATS integrations.",
      "EU-only infrastructure: one Docker image on Fly.io, Neon Postgres and Cloudflare R2 in Frankfurt, Paddle billing and a free trial.",
      "The marketing site in Astro, including a public demo that builds a test from any job ad.",
    ],
    ai: [
      {
        title: "AI test builder",
        body: "Paste a job description or a link: the model extracts the skills and drafts questions, wrong options and the invitation text. The recruiter edits and decides.",
      },
      {
        title: "Self-healing coding tasks",
        body: "Every generated coding task is run through the real grader and repaired from its actual output before a recruiter ever sees it.",
      },
      {
        title: "Guardrails, not vibes",
        body: "AI never scores a candidate. Summaries are built from numbers only and thrown away if the model invents a figure or recommends hire or reject. Model calls are routed to EU endpoints only, with a per-company AI budget.",
      },
      {
        title: "Evals and an MCP server",
        body: "An eval harness with golden sets and a calibrated LLM-as-judge picks models on evidence. A remote MCP server with per-user OAuth lets a recruiter's Claude or ChatGPT work in CandidCheck as them.",
      },
    ],
    process: [
      "I built CandidCheck with AI agent orchestration in Claude Code, and treated the agents like a team that needs a process.",
      "Each roadmap item is designed with the agent before it is built: the architecture, the data, and the decisions it must not make on its own.",
      "31 project skills encode the workflows: build, verify, pre-ship audit, error sweeps, test expansion and docs hygiene. When an agent gets something wrong, the lesson goes into the skill, so the next session doesn't repeat it.",
      "Every roadmap item is built in one session and verified by a separate, fresh session on its own worktree before it merges.",
      "Wording and product decisions come to me as one batch of questions. The rest of the agent's calls I review in its hand-over report.",
      "Before each release, five audit legs run in parallel, then a regression gate, the deploy and a release tag.",
      "Permanent tests guard the rules that must never break, such as tenant isolation and what data may reach a model. Nightly CI runs the full suite.",
    ],
    outcome: [
      "Live at app.candidcheck.com with a free trial.",
      "About 2,700 commits and 50 production releases since May 2026.",
      "Roadmap taken from MVP 1.0 to 8.5 in six months.",
    ],
    credits:
      "Brand identity and the landing page's visual design are by an external agency. I built the platform and coded the site.",
    gallery: [
      {
        src: asset("work/candidcheck/builder.webp"),
        alt: "Creating a screening with the AI test builder (demo data)",
        kind: "desktop",
        caption: "The AI test builder drafts a test from a job description.",
      },
      {
        src: asset("work/candidcheck/coding.webp"),
        alt: "Candidate coding question with editor and passing tests (demo data)",
        kind: "desktop",
        caption: "Candidate view: code runs against hidden tests in the browser.",
      },
      {
        src: asset("work/candidcheck/results.webp"),
        alt: "Recruiter results list (demo data)",
        kind: "desktop",
        caption: "Results ranked, with integrity flags at a glance.",
      },
      {
        visual: "candidcheck-pipeline",
        caption: "How I ship with Claude Code: build, verify, audit, release.",
      },
      {
        src: asset("work/candidcheck/mcp.webp"),
        alt: "CandidCheck MCP server connected in Claude Code",
        kind: "desktop",
        w: 840,
        h: 295,
        caption: "The CandidCheck MCP server, connected in Claude Code.",
      },
      {
        src: asset("work/candidcheck/landing.webp"),
        alt: "candidcheck.com homepage",
        kind: "desktop",
        caption: "candidcheck.com (agency design, built by me in Astro).",
      },
    ],
  },
  {
    slug: "vidapiena",
    title: "Vida Piena",
    kind: "Client · long-term, fully remote",
    tagline:
      "Website, booking platforms and two AI assistants for a tour guide in Rio, built remotely from Denmark.",
    summary:
      "Vida Piena is a one-person tour business in Rio de Janeiro: favela tours and full-day city tours, run by an Italian guide. Since June 2026 I've worked with him remotely from Denmark, getting him onto the booking platforms, building his bilingual website, and adding AI assistants that answer his customers and run his calendar.",
    role: "Consultant & developer · strategy, web, AI",
    period: "Jun 2026 – present",
    stack: [
      "Astro",
      "Cloudflare Workers",
      "Claude API",
      "WhatsApp Cloud API",
      "Telegram",
      "Bókun",
      "Whisper",
      "GSAP",
    ],
    links: [{ label: "riovidapiena.com", href: "https://riovidapiena.com" }],
    cover: {
      src: asset("work/vidapiena/cover.webp"),
      alt: "riovidapiena.com homepage",
      kind: "desktop",
    },
    problem:
      "A one-person tour business lives on its phone: WhatsApp questions at all hours, bookings arriving from Airbnb, Viator and GetYourGuide, and a calendar that must never double-book. The guide needed to be found, booked and answered without hiring anyone.",
    built: [
      "Listings on Airbnb Experiences, Viator and GetYourGuide, with Bókun as the channel manager keeping availability in sync everywhere.",
      "A bilingual Italian/English website with tour pages, a blog and online booking with PayPal through Bókun, hosted on Cloudflare Workers.",
      "A scroll story that descends from the top of the favela to the street, and an AI-search layer (llms.txt and structured data linking the platform listings).",
      "A sync from Bókun to Google Calendar every 15 minutes, so a booking on one platform blocks the others.",
    ],
    ai: [
      {
        title: "WhatsApp customer assistant",
        body: "Claude on Meta's WhatsApp Cloud API answers questions from the tour knowledge base, understands voice notes and photos, checks live availability and books tours in the chat through Bókun, and hands the conversation to the guide when it should.",
      },
      {
        title: "Telegram operations assistant",
        body: "The guide blocks dates, cancels bookings or asks for his agenda by text, voice or screenshot, and gets an evening digest and email alerts. The rule: the AI proposes, the code decides. Nothing changes until he taps ✅.",
      },
      {
        title: "Tested like software",
        body: "124 webhook tests and a scored set of real-world conversations run before every change; prompts are tried on a local model first, and every assistant has cost caps.",
      },
    ],
    process: [
      "Remote, async work with a non-technical client: short iterations, feedback by voice note, demos straight on his phone.",
      "Every change is written up in plain language, so he always knows what changed and why.",
    ],
    outcome: [
      "Live at riovidapiena.com since August 2026.",
      "The WhatsApp assistant is live on the guide's own number and answers real customers.",
      "Bookings come in through the website and the platforms, all kept in sync by Bókun.",
    ],
    gallery: [
      {
        visual: "vidapiena-chat",
        caption:
          "How the WhatsApp assistant books a tour (illustration with invented messages).",
      },
      {
        src: asset("work/vidapiena/tours.webp"),
        alt: "Tour list on riovidapiena.com",
        kind: "desktop",
        caption: "Tours with live availability and online booking.",
      },
      {
        src: asset("work/vidapiena/mobile.webp"),
        alt: "riovidapiena.com on a phone",
        kind: "mobile",
        caption: "On a phone.",
      },
      {
        src: asset("work/vidapiena/brand.webp"),
        alt: "Vida Piena graffiti logo on a favela wall",
        kind: "desktop",
        caption: "The brand: a graffiti wordmark from the favela it tours.",
      },
    ],
  },
  {
    slug: "proof",
    title: "PROOF",
    kind: "Own brand · web design",
    tagline:
      "A motion-heavy brand site for my own streetwear label, re-engineered as a hand-built React app.",
    summary:
      "PROOF is my own streetwear label: quiet, anti-hype, made to last. Its first site came out of an AI app builder. I rebuilt it as my own React and Framer Motion app, keeping the look and the copy but owning every interaction, with no injected scripts or trackers.",
    role: "Founder · design engineering",
    period: "2026",
    stack: ["React", "Vite", "Framer Motion", "Vercel"],
    links: [{ label: "proofwear.vercel.app", href: "https://proofwear.vercel.app" }],
    cover: {
      src: asset("work/proof/cover.webp"),
      alt: "PROOF homepage hero: LESS NOISE",
      kind: "desktop",
    },
    problem:
      "The AI-builder version looked right, but I didn't own it: injected scripts, no control over the motion, and no clean way to evolve it. I wanted the same feel, built properly.",
    built: [
      "A fullscreen entry gate and an 'establishing signal' loader with VHS and glitch effects and a 0→100 counter.",
      "Control-panel details: a live Warsaw clock, a cursor-coordinate readout, a tick-ruler scroll bar and an equalizer that follows the cursor.",
      "A glitching logo, letter-scramble hovers, letter-by-letter heading reveals and a marquee that speeds up with the scroll.",
      "The collection with a size picker and an in-browser cart, a manifesto, a community band, a video showreel and a drop archive.",
      "A strict three-colour system (bone, black, oxblood) and four typefaces, each with one job.",
    ],
    aiTitle: "Where AI came in",
    ai: [
      {
        title: "AI-assisted rebuild",
        body: "I had Claude capture the live site and write specs for its design, interactions and animations, then used those specs as the contract to rebuild and check every piece by hand.",
      },
    ],
    process: [
      "Spec first, then build section by section, comparing each against the original at desktop and phone sizes.",
    ],
    outcome: ["Live on Vercel, with no trackers and no injected scripts."],
    gallery: [
      {
        src: asset("work/proof/sections.webp"),
        alt: "PROOF manifesto and showreel section",
        kind: "desktop",
        caption: "Manifesto and showreel.",
      },
      {
        src: asset("work/proof/mobile.webp"),
        alt: "PROOF homepage on a phone",
        kind: "mobile",
        caption: "The hero on a phone.",
      },
      {
        src: asset("work/proof/menu.webp"),
        alt: "PROOF full-screen mobile menu",
        kind: "mobile",
        caption: "Full-screen mobile menu.",
      },
    ],
  },
  {
    slug: "magventure",
    title: "An AI agent for every department at MagVenture",
    kind: "In-house · AI engineering",
    tagline:
      "Each department gets an agent for its most repetitive work, and a person approves everything before it goes out.",
    summary:
      "At MagVenture, a Danish medical-technology company, I give each department an agent for its most repetitive work. I build it with the people who do that work, keep a person approving every output, then train the team and hand the agent over to a named owner in the department.",
    role: "AI Engineer",
    period: "2024 – present",
    stack: ["LLM agents", "SharePoint", "Outlook", "ChatGPT Enterprise", "Python", "Human-in-the-loop"],
    links: [],
    cover: {
      visual: "magventure-pipeline",
      caption: "How a department agent works (internal tools, shown as a diagram).",
    },
    problem:
      "Skilled people were spending hours on repetitive, document-heavy work: answering support cases, screening scientific literature for regulatory reports, translating device manuals. In a regulated medical-device company the answer can't be a chatbot that makes things up: every output has to be grounded, checkable and approved by a person.",
    built: [
      "Technical Support: an agent reads the support inbox overnight and drafts a reply to every case, using only approved documents from SharePoint. It flags when sources disagree instead of guessing, and the team reviews and sends each reply in the morning.",
      "Medical Affairs: literature screening for regulatory (MDR) reports. The agent screens papers in batches of about 50 (include, exclude or human review, each with a reason), finds the approved full texts and extracts the evidence into the team's review table. A person approves every step.",
      "Regulatory and labelling: AI-drafted translations of device manuals (IFUs), reviewed by qualified people. In progress.",
      "Company-wide: the ChatGPT Enterprise rollout, with a playbook, training sessions, live demos and connectors to Outlook, SharePoint, Excel and Notion.",
    ],
    ai: [
      {
        title: "Grounded, never invented",
        body: "Agents answer only from approved company documents, and say when sources conflict instead of papering over it.",
      },
      {
        title: "A person approves everything",
        body: "Agents draft, screen and extract; people review and decide. Every screening decision comes with a reason, so it can be checked.",
      },
      {
        title: "Built to be handed over",
        body: "Each agent is documented and owned by someone in the department, so it keeps running without me in the loop.",
      },
    ],
    process: [
      "Start with discovery sessions: sit with the department and find the task that repeats every day.",
      "Build the agent on their real documents, demo it early and iterate on their feedback.",
      "Train the team, then hand the agent to a named owner in the department.",
    ],
    outcome: [
      "Agents built for Technical Support and Medical Affairs; manual translation in progress.",
      "ChatGPT Enterprise rolled out company-wide, with training and live demos.",
      "Internal tools, so no screenshots or company data are shown here.",
    ],
    gallery: [
      {
        visual: "magventure-screening",
        caption: "Medical Affairs: literature screening for regulatory reports, with a person approving each step.",
      },
    ],
  },
  {
    slug: "colecchia",
    title: "Centro Revisioni Colecchia",
    kind: "Client · booking system",
    tagline:
      "Online booking and a back office for a car-inspection centre and garage in Turin.",
    summary:
      "A family garage in Turin took every booking by phone and on paper. I delivered their website, an online booking flow that knows each service's rules, and an admin panel that runs the day: appointments, customers, inspection due dates, rentals and offers.",
    role: "Product owner & developer",
    period: "Nov 2025 – Mar 2026",
    stack: ["React", "TypeScript", "Supabase", "Edge Functions", "Resend", "Lovable"],
    links: [{ label: "officinacolecchia.com", href: "https://officinacolecchia.com" }],
    cover: {
      src: asset("work/colecchia/cover.webp"),
      alt: "officinacolecchia.com homepage",
      kind: "desktop",
      w: 1600,
      h: 740,
    },
    problem:
      "Booking by phone and on paper meant interruptions during the working day and no overview of when each customer's inspection was due.",
    built: [
      "A booking flow: pick a service, a day and a free slot. Slot length and availability follow each service's rules, for example GPS installs only on Saturdays.",
      "An admin panel behind a login: dashboard, appointments, calendar, customers, inspection due dates, car rentals, offers and analytics.",
      "Automatic confirmation and reminder emails, including a reminder when a customer's inspection is due (Supabase Edge Functions and Resend).",
      "Local-search structured data and a WhatsApp contact button.",
    ],
    aiTitle: "Where AI came in",
    ai: [
      {
        title: "Built with an AI app builder",
        body: "I used Lovable as the build engine and Supabase as the backend, and owned what makes it the garage's own system: the data model, the booking rules, the admin workflows, row-level security and the email automations.",
      },
    ],
    process: [
      "Iterated with the owners on their real business rules over four months, one workflow at a time.",
    ],
    outcome: ["Live at officinacolecchia.com."],
    gallery: [
      {
        src: asset("work/colecchia/booking.webp"),
        alt: "Booking page with service selected and availability calendar",
        kind: "desktop",
        caption: "Booking: the calendar only offers slots that fit the service.",
      },
      {
        src: asset("work/colecchia/mobile.webp"),
        alt: "officinacolecchia.com on a phone",
        kind: "mobile",
        w: 640,
        h: 1075,
        caption: "On a phone.",
      },
    ],
  },
  {
    slug: "axel",
    title: "Axelbar & Axelhus",
    kind: "Client · website",
    tagline:
      "A day-to-night scroll site with a 3D ship's wheel for two bars on the same square in Helsingør.",
    summary:
      "Two venues share Axeltorv in Helsingør, Denmark: a maritime daytime bar and a late-night live-music bar. I built a concept site to pitch to the owners, and they took it.",
    role: "Designer & developer",
    period: "May 2026",
    stack: ["Vite", "TypeScript", "GSAP ScrollTrigger", "Lenis", "Three.js", "Vercel"],
    links: [
      { label: "axel-helsingor.vercel.app", href: "https://axel-helsingor.vercel.app" },
    ],
    cover: {
      src: asset("work/axel/cover.webp"),
      alt: "Axeltorv homepage hero",
      kind: "desktop",
    },
    problem:
      "Two very different venues on one square, and no website that showed either of them as they really are.",
    built: [
      "A shared home page that turns from day to night colours as you scroll, then one page per venue, in Danish and English.",
      "A procedural 3D ship's wheel (Three.js) that turns with the scroll on the bar's page.",
      "Menus, a monthly live-music calendar, a history timeline and reviews with their sources.",
      "A tight performance budget: about 6 KB of JavaScript on the home page.",
    ],
    aiTitle: "Where AI came in",
    ai: [
      {
        title: "Research before pixels",
        body: "I used AI to research the venues' history, menus and reviews into short briefs, then designed from real content instead of placeholders.",
      },
    ],
    process: [
      "Pitched with a working site instead of slides.",
    ],
    outcome: ["Accepted by the owners.", "Live on Vercel."],
    gallery: [
      {
        src: asset("work/axel/bar.webp"),
        alt: "Axelbar page with the 3D ship's wheel",
        kind: "desktop",
        caption: "The bar's page, with the ship's wheel that turns as you scroll.",
      },
      {
        src: asset("work/axel/mobile.webp"),
        alt: "Axeltorv site on a phone",
        kind: "mobile",
        caption: "On a phone.",
      },
    ],
  },
];

export const getCaseStudy = (slug: string) => work.find((w) => w.slug === slug);
