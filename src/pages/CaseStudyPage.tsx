import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { getCaseStudy, isVisual, work } from "../data/work";
import Media from "../components/ui/Media";
import Reveal from "../components/ui/Reveal";
import { usePageTitle } from "../lib/usePageTitle";
import NotFoundPage from "./NotFoundPage";

const ease = [0.16, 1, 0.3, 1] as const;

const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <Reveal as="section" className="grid gap-5 border-t border-line py-14 md:grid-cols-12 md:gap-10">
    <h2 className="text-display-s md:col-span-4 lg:col-span-3">{title}</h2>
    <div className="md:col-span-8 lg:col-span-9">{children}</div>
  </Reveal>
);

const CaseStudyPage = () => {
  const { slug = "" } = useParams();
  const study = getCaseStudy(slug);
  usePageTitle(study?.title);

  if (!study) return <NotFoundPage />;

  const index = work.findIndex((w) => w.slug === study.slug);
  const next = work[(index + 1) % work.length];
  const mobiles = study.gallery.filter((g) => !isVisual(g) && g.kind === "mobile");
  const wides = study.gallery.filter((g) => isVisual(g) || g.kind === "desktop");

  return (
    <article className="pb-section pt-28 sm:pt-32">
      <div className="page-x">
        <Link
          to="/#work"
          className="inline-flex items-center gap-1.5 text-[0.92rem] text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden /> All work
        </Link>

        <header className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="meta"
            >
              {study.kind}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.06, ease }}
              className="mt-4 text-display-l"
            >
              {study.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.14, ease }}
              className="mt-6 max-w-prose text-lead text-muted"
            >
              {study.summary}
            </motion.p>
          </div>

          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="grid grid-cols-2 gap-x-6 gap-y-6 self-end text-[0.93rem] lg:col-span-4 lg:grid-cols-1"
          >
            <div>
              <dt className="meta">Role</dt>
              <dd className="mt-1 text-ink">{study.role}</dd>
            </div>
            <div>
              <dt className="meta">When</dt>
              <dd className="mt-1 text-ink">{study.period}</dd>
            </div>
            <div className="col-span-2 lg:col-span-1">
              <dt className="meta">Stack</dt>
              <dd className="mt-1 text-ink">{study.stack.join(", ")}</dd>
            </div>
            {study.links.length > 0 && (
              <div className="col-span-2 lg:col-span-1">
                <dt className="meta">Live</dt>
                <dd className="mt-1 flex flex-wrap gap-x-4">
                  {study.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ink underline decoration-signal underline-offset-4 hover:text-signal"
                    >
                      {l.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  ))}
                </dd>
              </div>
            )}
          </motion.dl>
        </header>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease }}
          className="mt-14 sm:mt-20"
        >
          <Media item={study.cover} eager />
        </motion.div>

        <div className="mt-16">
          <Block title="The problem">
            <p className="max-w-prose text-lead text-ink">{study.problem}</p>
          </Block>

          <Block title="What I built">
            <ul className="max-w-prose space-y-4">
              {study.built.map((b) => (
                <li key={b} className="grid grid-cols-[1.25rem_1fr] gap-3 text-muted">
                  <span aria-hidden className="mt-[0.7em] h-px w-3 bg-signal" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </Block>

          <Block title={study.aiTitle ?? "The AI part"}>
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {study.ai.map((a) => (
                <div key={a.title}>
                  <h3 className="text-[1.08rem] font-semibold">{a.title}</h3>
                  <p className="mt-2 text-muted">{a.body}</p>
                </div>
              ))}
            </div>
          </Block>

          {study.process.length > 0 && (
            <Block title="How I worked">
              <div className="max-w-prose space-y-4 text-muted">
                {study.process.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Block>
          )}

          <Block title="Outcome">
            <ul className="max-w-prose space-y-3">
              {study.outcome.map((o) => (
                <li key={o} className="flex gap-3 text-ink">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-signal" aria-hidden />
                  {o}
                </li>
              ))}
            </ul>
            {study.credits && <p className="mt-8 max-w-prose text-[0.92rem] text-faint">{study.credits}</p>}
          </Block>
        </div>

        {(wides.length > 0 || mobiles.length > 0) && (
          <section aria-label="Gallery" className="mt-6 space-y-14 border-t border-line pt-14">
            {wides.map((g, i) => (
              <Reveal key={i}>
                <figure>
                  <Media item={g} />
                  <figcaption className="meta mt-3">{g.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
            {mobiles.length > 0 && (
              <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                {mobiles.map((g, i) => (
                  <Reveal key={i} delay={i * 0.06}>
                    <figure>
                      <Media item={g} />
                      <figcaption className="meta mt-3 text-center">{g.caption}</figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            )}
          </section>
        )}

        <Link
          to={`/work/${next.slug}`}
          className="group mt-24 flex flex-col gap-3 rounded-2xl border border-line bg-surface p-8 transition-colors hover:border-ink/30 sm:flex-row sm:items-end sm:justify-between sm:p-12"
        >
          <div>
            <p className="meta">Next project</p>
            <p className="mt-3 font-display text-display-m font-semibold">{next.title}</p>
            <p className="mt-2 max-w-prose text-muted">{next.tagline}</p>
          </div>
          <ArrowUpRight
            className="h-8 w-8 shrink-0 text-ink transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-signal"
            aria-hidden
          />
        </Link>
      </div>
    </article>
  );
};

export default CaseStudyPage;
