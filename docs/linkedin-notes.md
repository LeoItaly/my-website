# LinkedIn update notes

Written from the same sources as the website (`src/data/work.ts`, `lab.ts`, `profile.ts`) and checked
against the live profile on 2026-11-28, so the two stay consistent. Copy and paste section by section.

Portfolio link to use everywhere: https://leoitaly.github.io/my-website/

## Applied on 2026-11-28 (nothing shared to the feed)

- Featured: portfolio link with the new share card.
- MagVenture "AI Integration Specialist": "What's built so far" bullets added (title unchanged).
- Student Assistant: ended Jul 2026.
- Projects added with case-study links: CandidCheck, Vida Piena, PROOF, Axelbar & Axelhus,
  Daily quiz bot, Reel-to-text bot. Colecchia got its case-study link. "Netto" dropped from the
  Panino Maker title (thumbnail and description left as they were).
- Certifications added: DataCamp Associate AI Engineer for Developers, LangChain Deep Agents.
- Kept as is by choice: headline, About section, the existing positions.
- Not added: CandidCheck and freelance as Experience positions.

Case-study URLs end with a slash (`/work/<slug>/`) so LinkedIn previews them without a redirect.

## Changed on 2026-11-29: projects link to the project itself

Wherever a project has its own live site, its LinkedIn media is now that site's link and preview
instead of the portfolio case-study card:

| Project | Media link | Preview LinkedIn shows |
|---|---|---|
| CandidCheck | https://candidcheck.com/ | Site share card ("See what candidates can really do…") |
| Vida Piena | https://riovidapiena.com/ | Vidapiena graffiti logo |
| PROOF | https://proofwear.vercel.app/ | "LESS NOISE" hero shot (share image added to the site on 2026-11-29) |
| Axelbar & Axelhus | https://axel-helsingor.vercel.app/ | Photo of the bar at night |
| Colecchia | https://officinacolecchia.com/ | Homepage hero (custom thumbnail uploaded; the portfolio card and the old logo item were removed) |

Daily quiz bot and Reel-to-text bot have no site of their own, so they keep the portfolio `#lab` link.
Featured still points to the portfolio.

Share images added on 2026-11-29 (1200x630 hero shots of each live site):

- PROOF: `public/og-image.jpg` plus absolute og:image/twitter tags, commit 8f12780 in LeoItaly/PROOF,
  deployed with `vercel --prod`. LinkedIn cache refreshed; the project media shows the new image.
- Colecchia: `public/og-image.jpg` (index.html already pointed to it), commit 645a1cd, plus
  abf5027 which versions the tag as `og-image.jpg?v=2`, in LeoItaly/colecchia-auto-web. Both
  published from Lovable. LinkedIn had cached the earlier 404 and still showed a Klarna logo in
  Post Inspector, so the project media uses the same image uploaded as a custom thumbnail.
  LinkedIn's own preview should catch up when its cache expires (up to about a week).

## Changed on 2026-11-29: About gains "problem first, design first"

The live About is still Leo's own text, not the draft below. Two edits, matching the website's
"How I work" section:

- Paragraph 3 now says the job is understanding what people are actually trying to accomplish,
  which isn't always what they first ask for, then designing the solution.
- A new paragraph after it: coding agents made code cheap, design still isn't; on CandidCheck every
  change is designed with the agent first, review is automated, agent mistakes become skill rules,
  and "agents check the lines; I check the decisions" (2,700 commits, 50 releases in six months).

Saved without sharing to the feed. The About is now about 1,670 characters.

---

## What's on LinkedIn today vs. the website

| Item | LinkedIn now | Website | Suggested action |
|---|---|---|---|
| Headline | "AI Specialist @ MagVenture \| AI Agents, Automation & Business Process Innovation" | Builds custom AI agents | Optional refresh (see Headline below) |
| Student Assistant | Part-time, Oct 2024 – present | Folded into the MagVenture entry | End it (approved 2026-11-28) |
| CandidCheck | Missing | Lead AI Engineer, May 2026 – present | Add as a new position |
| Independent client work | Missing | AI & web developer, 2025 – present | Add as a new position |
| Panino Maker project | Titled "Netto Panino Maker" | "Panino Maker" (no supermarket brand) | Rename to "Panino Maker" (approved) |
| DTU | Feb 2024 – May 2026 | 2024 – 2026 (graduated June 2026) | Fine as is, or set the end date to June |
| Certifications | 6 Anthropic, 3 Boot.dev, 1 DataCamp | Also lists DataCamp "for Developers" and LangChain Deep Agents | Add both (approved) |

---

## Headline (max 220 characters)

Keeps MagVenture out of the spotlight, as on the site:

1. `AI Engineer | I build custom AI agents with the teams that use them | Claude, MCP, agentic workflows, automation | MSc Human-Centered AI, DTU`
2. `AI Engineer building custom agents that take repetitive work off teams | Human-in-the-loop by design | Claude API, MCP, Python, TypeScript | Copenhagen`

## About (max 2,600 characters)

> I build custom AI agents that take the repetitive work off a team.
>
> Coding agents made writing code cheap. Understanding the problem and designing the right solution still aren't, and that's where most of my time goes. I start next to the people doing the work, and I don't just build what's asked: the first question is what they're trying to accomplish, because the better solution often isn't the one in the request. Then I design it (architecture, data, where a person signs off, what can go wrong), prototype on their real data within days and iterate on their feedback. Finally I connect it to the apps they use every day, train the team and hand the agent to a named owner.
>
> What that looks like in practice:
> • In-house: each department gets an agent for its most repetitive work. Support gets draft replies from the inbox, grounded only in approved documents; Medical Affairs gets literature screening for regulatory reports, with a reason for every decision.
> • CandidCheck: I built a technical hiring-test platform from zero as its lead AI engineer: AI test builder, sandboxed code execution in 18 languages, evals with an LLM-as-judge and a remote MCP server, all hosted in the EU.
> • Vida Piena: for a tour guide in Rio, working remotely from Denmark, I set up the booking platforms, built the website and added a Claude WhatsApp assistant that answers real customers and books tours, plus a Telegram assistant that runs his calendar.
>
> I build with agents the same way. On CandidCheck, Claude Code works like a small engineering team, and I run it like one. Every change is designed with the agent before any code. Review is automated: a fresh session verifies each change and parallel audits run before every release. When an agent gets something wrong, the fix goes into its skills, so the mistake doesn't come back. The judgment calls stay with me: agents check the lines; I check the decisions. That's how I shipped about 2,700 commits and 50 production releases in six months.
>
> MSc in Human-Centered AI from DTU (2026), BSc in Computer & Media Engineering from Politecnico di Torino. Italian, based in Copenhagen.
>
> Case studies: https://leoitaly.github.io/my-website/

---

## Experience

### MagVenture · existing "AI Integration Specialist" entry (full-time)
Keep the title and current description as they are, and add the concrete agents below it. Only the agents that are running or built are listed; none of the planned pilot agents go on LinkedIn.

> What's built so far:
> • Technical Support: an agent drafts a reply to every case in the support inbox overnight, using only approved SharePoint documents and flagging conflicting sources. The team reviews and sends each reply in the morning.
> • Medical Affairs: literature screening for MDR regulatory reports. Papers are screened in batches (include, exclude or human review, each with a reason), approved full texts are found and evidence is extracted into the team's review table, with a person approving each step.
> • Regulatory and labelling: AI-drafted translations of device manuals, reviewed by qualified people (in progress).
> • Company-wide ChatGPT Enterprise rollout: playbook, training, live demos and connectors to Outlook, SharePoint, Excel and Notion.
> Every agent is built with the department, trained on, and handed over to a named owner.

Don't add colleague names or internal plans: the profile is public.

### CandidCheck · Lead AI Engineer · May 2026 – present · Remote (new)
> Built the technical hiring-test platform from zero: architecture, backend, EU infrastructure, AI features and the marketing site.
> • Candidate tests in the browser with sandboxed code execution in 18 languages, scored by hidden tests.
> • AI test builder that drafts tests from a job description; AI never grades candidates, by design.
> • Self-healing generated coding tasks, an eval harness with a calibrated LLM-as-judge, and a remote MCP server with per-user OAuth.
> • Multi-tenant SaaS on Fly.io, Neon Postgres and Cloudflare R2 in Frankfurt; Paddle billing; Zapier, Make, Slack and ATS integrations.
> • Built with AI agent orchestration in Claude Code: 31 project skills, build/verify sessions and parallel pre-release audits. About 2,700 commits and 50 production releases in six months.

Skills: AI Agents · FastAPI · React · PostgreSQL · Claude Code · Model Context Protocol (MCP) · LLM Evaluation

### Independent · AI & web developer · 2025 – present (new)
> Websites, booking systems and AI assistants for small businesses in Italy, Denmark and Brazil.
> • Vida Piena (Rio de Janeiro): booking-platform setup (Bókun, Viator, GetYourGuide, Airbnb), bilingual website, a Claude WhatsApp assistant live with real customers, and a Telegram operations assistant.
> • Centro Revisioni Colecchia (Turin): online booking with service rules, admin panel and automatic inspection reminders.
> • Axelbar & Axelhus (Helsingør): day-to-night scroll site with a 3D ship's wheel, pitched and accepted.

Keep as they are: Student Assistant at MagVenture, athme (Software Developer Internship, Feb – Sep 2025), Solomon Learning Group (Aug 2025).

---

## Projects section

Already on LinkedIn (keep): MSc thesis, Panino Maker, Colecchia, GoodClass.ai, MoodWise, NYC Noise Story, UX Engineering, Deep Learning in CV, DDPM, WebGL reflections.

Add these (since 2026-11-29 the media link is the project's own site where it has one; see above):

| Project | Dates | Link |
|---|---|---|
| CandidCheck | May 2026 – present | https://leoitaly.github.io/my-website/work/candidcheck |
| Vida Piena: website, booking and AI assistants | Jun 2026 – present | https://leoitaly.github.io/my-website/work/vidapiena |
| PROOF brand website | 2026 | https://leoitaly.github.io/my-website/work/proof |
| Axelbar & Axelhus website | May 2026 | https://leoitaly.github.io/my-website/work/axel |
| Daily quiz bot (Telegram) | 2026 | https://leoitaly.github.io/my-website/#lab |
| Reel-to-text bot (local Whisper + OCR) | 2026 | https://leoitaly.github.io/my-website/#lab |

Also add the case-study link to the existing Colecchia project: https://leoitaly.github.io/my-website/work/colecchia

Short descriptions:

- **CandidCheck:** A technical hiring-test platform I built from zero: AI test builder, sandboxed code execution, live in the EU. Recruiters send one link; candidates answer multiple-choice, written and coding questions in 18 languages, scored by hidden tests. AI drafts tests but never grades.
- **Vida Piena:** Website, booking platforms and two AI assistants for a tour guide in Rio, built remotely from Denmark. A Claude WhatsApp assistant answers real customers, understands voice notes and photos and books tours through Bókun; a Telegram assistant runs the guide's calendar ("the AI proposes, the code decides").
- **PROOF:** A motion-heavy brand site for my own streetwear label, rebuilt from its first AI-builder version as a hand-built React and Framer Motion app with no trackers.
- **Axelbar & Axelhus:** A Danish/English scroll site for two bars in Helsingør, with a day-to-night colour shift and a 3D ship's wheel. Pitched as a concept; the owners took it.
- **Daily quiz bot:** Turns my notes into flashcards and quizzes me every morning on Telegram, grading free-text answers. Cloudflare Workers, Workers AI and Groq; $0 a month.
- **Reel-to-text bot:** Share an Instagram reel to Telegram and get caption, transcript and on-screen text back. Runs locally on my GPU with faster-whisper and RapidOCR.

---

## Featured section

1. Portfolio: https://leoitaly.github.io/my-website/ (the share image is set, so the card shows the headline and screenshots)
2. CandidCheck case study
3. Vida Piena case study
4. A post about the Claude Code build/verify process on CandidCheck (good candidate for a new post)

## Skills to add or pin (top 3 first)

AI Agents · Model Context Protocol (MCP) · Claude Code · LLM Evaluation · Workflow Automation · Human-in-the-loop AI · Python · TypeScript · FastAPI · React · PostgreSQL · Cloudflare Workers

## Rules carried over from the website

- No colleague names, client prices, customer names, customer counts or uptime figures.
- MagVenture: only agents that are running or built; planned pilot agents stay out until they're live.
- CandidCheck: credit the external agency for brand identity and landing design.
- Colecchia: "built with Lovable and Supabase", not hand-coded.
- PROOF: "rebuilt", not "designed from scratch"; no online-sales claim.
