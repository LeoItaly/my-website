import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { work, type CaseStudy } from "../../data/work";
import Media from "../ui/Media";
import Reveal from "../ui/Reveal";

const WorkRow = ({ item, index }: { item: CaseStudy; index: number }) => {
  const flip = index % 2 === 1;
  const href = `/work/${item.slug}`;
  return (
    <Reveal as="li" className="group relative grid items-center gap-8 md:grid-cols-12 md:gap-12">
      <Link
        to={href}
        tabIndex={-1}
        aria-hidden
        className={`block md:col-span-7 ${flip ? "md:order-2" : ""}`}
      >
        <div className="transition-transform duration-500 ease-out-quart group-hover:-translate-y-1">
          <Media item={item.cover} />
        </div>
      </Link>
      <div className={`md:col-span-5 ${flip ? "md:order-1" : ""}`}>
        <p className="meta">
          {item.kind} · {item.period}
        </p>
        <h3 className="mt-3 text-display-m">
          <Link to={href} className="outline-none after:absolute after:inset-0 focus-visible:underline md:after:hidden">
            {item.title}
          </Link>
        </h3>
        <p className="mt-4 text-lead text-muted">{item.tagline}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
          {item.stack.slice(0, 4).map((s) => (
            <li key={s} className="tag">
              {s}
            </li>
          ))}
        </ul>
        <Link
          to={href}
          className="mt-7 inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-signal"
        >
          Read the case study
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </div>
    </Reveal>
  );
};

const SelectedWork = () => (
  <section id="work" className="scroll-mt-20 py-section">
    <div className="page-x">
      <Reveal className="mb-16 grid gap-6 md:mb-24 md:grid-cols-12">
        <h2 className="text-display-l md:col-span-6">Selected work</h2>
        <p className="max-w-prose text-lead text-muted md:col-span-6 md:pt-3">
          Real projects for real people: a hiring platform, a tour guide's WhatsApp, a garage's
          booking desk, and the agents I build in-house.
        </p>
      </Reveal>
      <ol className="relative space-y-24 md:space-y-36">
        {work.map((item, i) => (
          <WorkRow key={item.slug} item={item} index={i} />
        ))}
      </ol>
    </div>
  </section>
);

export default SelectedWork;
