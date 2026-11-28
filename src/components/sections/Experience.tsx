import { Link } from "react-router-dom";
import { certifications, education, experience, profile } from "../../data/profile";
import Reveal from "../ui/Reveal";

const Experience = () => (
  <section id="experience" className="scroll-mt-20 border-t border-line py-section">
    <div className="page-x grid gap-14 lg:grid-cols-12">
      <Reveal className="lg:col-span-4">
        <h2 className="text-display-l">Experience</h2>
        <div className="mt-8 flex items-center gap-4 lg:block">
          <img
            src={profile.photo}
            alt="Leonardo Rodovero"
            width={800}
            height={800}
            loading="lazy"
            decoding="async"
            className="h-20 w-20 shrink-0 rounded-full border border-line bg-surface object-cover lg:h-40 lg:w-40"
          />
          <p className="max-w-[36ch] text-muted lg:mt-6">
            Italian, based in Denmark. I studied computer engineering in Turin and Human-Centered AI
            at DTU, and now build AI tools for companies, startups and small businesses.
          </p>
        </div>
      </Reveal>

      <div className="lg:col-span-8">
        <ol className="border-t border-line">
          {experience.map((role, i) => (
            <Reveal
              as="li"
              key={role.org}
              delay={i * 0.04}
              className="grid gap-2 border-b border-line py-7 sm:grid-cols-[10rem_1fr] sm:gap-8"
            >
              <p className="meta pt-1.5">{role.period}</p>
              <div>
                <h3 className="text-display-s">
                  {role.title} <span className="text-muted">· {role.org}</span>
                </h3>
                <p className="mt-2 max-w-prose text-[0.98rem] text-muted">
                  {role.summary}
                  {role.link && (
                    <>
                      {" "}
                      <Link to={role.link} className="link-underline text-ink">
                        Case study
                      </Link>
                    </>
                  )}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="mt-16 grid gap-12 sm:grid-cols-2">
          <Reveal>
            <h3 className="text-display-s">Education</h3>
            <ul className="mt-5 space-y-4">
              {education.map((e) => (
                <li key={e.org}>
                  <p className="text-ink">{e.title}</p>
                  <p className="text-[0.92rem] text-muted">
                    {e.org} · {e.period}
                  </p>
                </li>
              ))}
            </ul>
            <Link to="/university" className="link-underline mt-6 inline-block text-[0.95rem] text-ink">
              University projects and papers
            </Link>
          </Reveal>
          <Reveal delay={0.06}>
            <h3 className="text-display-s">Certifications</h3>
            <ul className="mt-5 space-y-3">
              {certifications.map((c) => (
                <li key={c.title} className="flex items-baseline justify-between gap-4">
                  <span className="text-[0.95rem] text-ink">
                    {c.title} <span className="text-muted">· {c.issuer}</span>
                  </span>
                  <span className="meta shrink-0">{c.date}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
