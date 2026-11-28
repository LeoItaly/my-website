import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import { universityProjects, type UniversityProject } from "../data/university";
import { papers } from "../data/papers";
import ProjectDetail from "../components/sections/ProjectDetail";
import Reveal from "../components/ui/Reveal";
import { usePageTitle } from "../lib/usePageTitle";

const ease = [0.16, 1, 0.3, 1] as const;

const filters = [
  { id: "all", label: "All" },
  { id: "computer-vision", label: "Computer vision" },
  { id: "ai-systems", label: "AI systems" },
  { id: "data-science", label: "Data science & ML" },
  { id: "web-development", label: "Web & UX" },
  { id: "research", label: "Research" },
];

const THESIS_ID = "master-thesis-food-waste";

const UniversityPage = () => {
  usePageTitle("University archive");
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState<UniversityProject | null>(null);

  const thesis = universityProjects.find((p) => p.id === THESIS_ID)!;
  const projects = useMemo(
    () =>
      universityProjects.filter(
        (p) => p.id !== THESIS_ID && (filter === "all" || p.categories.includes(filter))
      ),
    [filter]
  );

  return (
    <div className="pb-section pt-28 sm:pt-36">
      <div className="page-x">
        <header className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="meta"
          >
            DTU · HKUST · Politecnico di Torino
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.06, ease }}
            className="mt-4 text-display-l"
          >
            University archive
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease }}
            className="mt-6 max-w-prose text-lead text-muted"
          >
            My MSc in Human-Centered AI at DTU (2024 to 2026) and a summer of applied generative AI
            at HKUST: research, coursework, papers and posters. The groundwork behind the industry
            projects.
          </motion.p>
        </header>

        {/* Thesis highlight */}
        <Reveal className="mt-16 grid overflow-hidden rounded-2xl border border-line bg-surface lg:grid-cols-12">
          <div className="relative min-h-[260px] lg:col-span-7">
            <img
              src={thesis.image}
              alt="Thesis website hero: what 47 million baskets reveal about how Denmark eats"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
          <div className="flex flex-col justify-between gap-8 p-8 sm:p-10 lg:col-span-5">
            <div>
              <p className="meta">MSc thesis · DTU · June 2026</p>
              <h2 className="mt-3 text-display-m">Learning Danish shopping habits in relation to food waste</h2>
              <p className="mt-4 text-muted">{thesis.description}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => setOpen(thesis)} className="btn-signal">
                Read the details
              </button>
              {thesis.projectGithub && (
                <a href={thesis.projectGithub} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  Code <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              )}
            </div>
          </div>
        </Reveal>

        {/* Projects */}
        <section aria-labelledby="projects-title" className="mt-section">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 id="projects-title" className="text-display-m">
              Course projects
            </h2>
            <div role="group" aria-label="Filter projects" className="-mx-1 flex flex-wrap gap-1.5">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  aria-pressed={filter === f.id}
                  className={`rounded-full border px-3.5 py-1.5 text-[0.88rem] transition-colors ${
                    filter === f.id
                      ? "border-ink bg-ink text-bg"
                      : "border-line text-muted hover:border-ink/40 hover:text-ink"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <li key={p.id}>
                <button type="button" onClick={() => setOpen(p)} className="group block w-full text-left">
                  <div className="overflow-hidden rounded-xl border border-line bg-surface">
                    <img
                      src={p.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out-quart group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="meta mt-4">{p.course}</p>
                  <h3 className="mt-2 text-[1.15rem] font-semibold leading-snug transition-colors group-hover:text-signal">
                    {p.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-[0.95rem] text-muted">{p.description}</p>
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Papers & posters */}
        <section id="papers" aria-labelledby="papers-title" className="mt-section scroll-mt-24">
          <h2 id="papers-title" className="text-display-m">
            Papers & posters
          </h2>
          <ul className="mt-10 border-t border-line">
            {papers.map((paper) => (
              <li key={paper.id} className="border-b border-line">
                <a
                  href={paper.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[4.5rem_1fr] items-center gap-5 py-5 sm:grid-cols-[6rem_1fr_auto]"
                >
                  <img
                    src={paper.thumbnail}
                    alt=""
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-md border border-line bg-surface object-cover"
                  />
                  <div className="min-w-0">
                    <p className="font-medium leading-snug text-ink transition-colors group-hover:text-signal">
                      {paper.title}
                    </p>
                    <p className="meta mt-1">
                      {paper.type === "poster" ? "Poster" : "Paper"} · {paper.course} · {paper.date}
                    </p>
                  </div>
                  <span className="hidden items-center gap-1.5 text-[0.9rem] text-muted transition-colors group-hover:text-ink sm:inline-flex">
                    <FileText className="h-4 w-4" aria-hidden /> PDF
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <ProjectDetail project={open} onClose={() => setOpen(null)} />
    </div>
  );
};

export default UniversityPage;
