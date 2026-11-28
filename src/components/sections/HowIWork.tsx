import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../ui/Reveal";
import Visual from "../visuals/Visual";

const steps = [
  {
    title: "Sit with the team",
    body: "I start next to the person doing the work, not with a spec. Where do the hours go? What gets copied by hand between tools?",
  },
  {
    title: "Prototype in days",
    body: "A working tool on their real data within days, so the feedback is about something they can click, not a slide.",
  },
  {
    title: "Iterate on feedback",
    body: "Short loops: watch them use it, fix what slows them down, repeat. Most of the value shows up here.",
  },
  {
    title: "Ship, train, hand over",
    body: "Wire it into the apps they already use, keep a person approving what goes out, train the team and hand it to a named owner.",
  },
];

const HowIWork = () => (
  <section id="how" className="scroll-mt-20 border-t border-line bg-surface/60 py-section">
    <div className="page-x">
      <Reveal className="mb-16 max-w-3xl">
        <h2 className="text-display-l">How I work</h2>
        <p className="mt-6 max-w-prose text-lead text-muted">
          The model is rarely the hard part. The hard part is finding the work worth automating and
          building something people trust enough to use every day.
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
          <h3 className="text-display-m">I build with agents, too</h3>
          <p className="mt-5 text-muted">
            On CandidCheck, Claude Code works like a small engineering team with a process: a project
            skill for every workflow, a fresh session that verifies each change, and parallel audits
            before every release. It's how I shipped about 2,700 commits and 50 production releases
            in six months, with the tests to back them.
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
