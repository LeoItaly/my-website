import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, FileText, Github, Play, X } from "lucide-react";
import type { ReactNode } from "react";
import type { UniversityProject } from "../../data/university";

interface ProjectDetailProps {
  project: UniversityProject | null;
  onClose: () => void;
}

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="border-t border-line pt-6">
    <h3 className="text-[1.05rem] font-semibold">{title}</h3>
    <div className="mt-3 text-[0.97rem] leading-relaxed text-muted">{children}</div>
  </section>
);

const LinkPill = ({ href, icon, children }: { href: string; icon: ReactNode; children: ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-[0.88rem] text-ink transition-colors hover:border-ink/40"
  >
    {icon}
    {children}
  </a>
);

/** Detail view for an academic project, as an accessible dialog. */
const ProjectDetail = ({ project, onClose }: ProjectDetailProps) => {
  const p = project;
  const github = p?.projectGithub || p?.github;
  const paper = p?.paperAvailable ? p?.paperUrl || p?.paper : undefined;

  return (
    <Dialog.Root open={!!p} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-[oklch(0.1_0.01_60/0.7)]" />
        <Dialog.Content className="fixed inset-x-0 bottom-0 z-[80] mx-auto flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-line bg-bg shadow-2xl outline-none sm:inset-y-[4vh] sm:bottom-auto sm:rounded-2xl">
          {p && (
            <>
              <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5 sm:px-8">
                <div className="min-w-0">
                  <p className="meta">{p.course}</p>
                  <Dialog.Title className="mt-2 font-display text-display-s font-semibold">{p.title}</Dialog.Title>
                  <Dialog.Description className="mt-2 text-[0.95rem] text-muted">{p.snippet}</Dialog.Description>
                </div>
                <Dialog.Close
                  aria-label="Close"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-muted hover:bg-surface hover:text-ink"
                >
                  <X className="h-5 w-5" />
                </Dialog.Close>
              </div>

              <div className="space-y-6 overflow-y-auto px-6 py-6 sm:px-8">
                <img src={p.image} alt="" className="aspect-[16/8] w-full rounded-xl border border-line object-cover" />

                <div className="flex flex-wrap gap-2">
                  {github && (
                    <LinkPill href={github} icon={<Github className="h-3.5 w-3.5" />}>
                      Code
                    </LinkPill>
                  )}
                  {p.additionalGithub?.map((g) => (
                    <LinkPill key={g} href={g} icon={<Github className="h-3.5 w-3.5" />}>
                      More code
                    </LinkPill>
                  ))}
                  {paper && (
                    <LinkPill href={paper} icon={<FileText className="h-3.5 w-3.5" />}>
                      Paper
                    </LinkPill>
                  )}
                  {p.posterUrls?.map((u, i) => (
                    <LinkPill key={u} href={u} icon={<FileText className="h-3.5 w-3.5" />}>
                      Poster {p.posterUrls!.length > 1 ? i + 1 : ""}
                    </LinkPill>
                  ))}
                  {p.projectWebsite && (
                    <LinkPill href={p.projectWebsite} icon={<ArrowUpRight className="h-3.5 w-3.5" />}>
                      Website
                    </LinkPill>
                  )}
                  {p.prototypeVideo && (
                    <LinkPill href={p.prototypeVideo} icon={<Play className="h-3.5 w-3.5" />}>
                      Prototype video
                    </LinkPill>
                  )}
                  {p.canvaPresentation && (
                    <LinkPill href={p.canvaPresentation} icon={<ArrowUpRight className="h-3.5 w-3.5" />}>
                      Presentation
                    </LinkPill>
                  )}
                  {p.courseExercises && (
                    <LinkPill href={p.courseExercises} icon={<Github className="h-3.5 w-3.5" />}>
                      Course exercises
                    </LinkPill>
                  )}
                </div>

                <dl className="grid gap-4 text-[0.93rem] sm:grid-cols-2">
                  <div>
                    <dt className="meta">Role</dt>
                    <dd className="mt-1 text-ink">{p.role}</dd>
                  </div>
                  <div>
                    <dt className="meta">Tools</dt>
                    <dd className="mt-1 text-ink">{p.technologies}</dd>
                  </div>
                </dl>

                <Section title="Why">{p.motivation}</Section>
                <Section title="Scope">{p.scope}</Section>
                <Section title="Key contributions">
                  <ul className="list-disc space-y-1.5 pl-5">
                    {p.keyContributions.map((k) => (
                      <li key={k}>{k}</li>
                    ))}
                  </ul>
                </Section>

                {p.subProjects && p.subProjects.length > 0 && (
                  <Section title="Projects in this course">
                    <div className="space-y-5">
                      {p.subProjects.map((s) => (
                        <div key={s.id}>
                          <p className="font-medium text-ink">{s.title}</p>
                          <p className="mt-1">{s.description}</p>
                          {s.paperUrl && (
                            <a href={s.paperUrl} target="_blank" rel="noopener noreferrer" className="link-underline mt-1 inline-block text-ink">
                              Report (PDF)
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </Section>
                )}

                {p.secondaryProjects && p.secondaryProjects.length > 0 && (
                  <Section title="Related work">
                    <div className="space-y-5">
                      {p.secondaryProjects.map((s) => (
                        <div key={s.title}>
                          <p className="font-medium text-ink">{s.title}</p>
                          <p className="mt-1">{s.description}</p>
                          <div className="mt-1 flex gap-4">
                            {s.website && (
                              <a href={s.website} target="_blank" rel="noopener noreferrer" className="link-underline text-ink">
                                Website
                              </a>
                            )}
                            {s.github && (
                              <a href={s.github} target="_blank" rel="noopener noreferrer" className="link-underline text-ink">
                                Code
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </Section>
                )}

                <Section title="Outcome">{p.outcome}</Section>
                <Section title="What I learned">
                  <ul className="list-disc space-y-1.5 pl-5">
                    {p.whatILearned.map((w) => (
                      <li key={w}>{w}</li>
                    ))}
                  </ul>
                </Section>
                {p.futureWork && <Section title="Next steps">{p.futureWork}</Section>}
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default ProjectDetail;
