import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../ui/Reveal";
import Visual from "../visuals/Visual";

const steps = [
  {
    title: "Understand the problem",
    body: "I start next to the people doing the work, and I don't just build what's asked. The first question is what they're trying to accomplish. Often the better solution isn't the one in the request.",
  },
  {
    title: "Design the solution",
    body: "Architecture, data, where a person signs off, what can go wrong. I settle these before anything gets built, because they decide whether the result is right.",
  },
  {
    title: "Prototype and iterate",
    body: "A working tool on their real data within days, then short loops: watch them use it, fix what slows them down, repeat.",
  },
  {
    title: "Ship, train, hand over",
    body: "Wire it into the apps they already use, keep a person approving what goes out, train the team and hand it to a named owner.",
  },
];

const agentRules = [
  {
    title: "Design first.",
    body: "Every change starts with me and the agent agreeing on the architecture, before any code.",
  },
  {
    title: "Review is automated.",
    body: "A fresh session verifies each change and parallel audits run before every release. When an agent gets something wrong, the fix goes into its skills, so the mistake doesn't come back.",
  },
  {
    title: "Judgment stays with me.",
    body: "Agents bring me the calls they can't make well alone, and I read the report of every decision they made.",
  },
];

const HowIWork = () => (
  <section id="how" className="scroll-mt-20 border-t border-line bg-surface/60 py-section">
    <div className="page-x">
      <Reveal className="mb-16 max-w-3xl">
        <h2 className="text-display-l">How I work</h2>
        <p className="mt-6 max-w-prose text-lead text-muted">
          Coding agents made writing code cheap. Understanding the problem and designing the right
          solution still aren't, and that's where most of my time goes.
        </p>
      </Reveal>

      <ol className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 0.07}>
            <span className="font-display text-[3.25rem] font-[300] leading-none text-signal">
              {i + 1}
            </span>
            <h3 className="mt-5 text-display-s">{s.title}</h3>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">{s.body}</p>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-24 grid items-center gap-10 rounded-2xl border border-line bg-bg p-6 sm:p-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <h3 className="text-display-m">Agents write the code. I make the calls.</h3>
          <p className="mt-5 text-muted">
            On CandidCheck, Claude Code works like a small engineering team, and I run it like one.
          </p>
          <ul className="mt-5 space-y-3 text-muted">
            {agentRules.map((r) => (
              <li key={r.title} className="grid grid-cols-[1.25rem_1fr] gap-3">
                <span aria-hidden className="mt-[0.7em] h-px w-3 bg-signal" />
                <span>
                  <strong className="font-semibold text-ink">{r.title}</strong> {r.body}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-muted">
            Agents check the lines; I check the decisions. That's how I shipped about 2,700 commits
            and 50 production releases in six months, with the tests to back them.
          </p>
          <Link
            to="/work/candidcheck"
            className="mt-7 inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-signal"
          >
            See the CandidCheck case study <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="lg:col-span-7">
          <Visual name="candidcheck-pipeline" />
        </div>
      </Reveal>
    </div>
  </section>
);

export default HowIWork;
