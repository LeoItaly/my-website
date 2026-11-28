import { ArrowUpRight } from "lucide-react";
import { lab } from "../../data/lab";
import Reveal from "../ui/Reveal";
import Visual from "../visuals/Visual";

const Lab = () => (
  <section id="lab" className="scroll-mt-20 border-t border-line py-section">
    <div className="page-x">
      <Reveal className="mb-14 grid gap-6 md:grid-cols-12">
        <h2 className="text-display-l md:col-span-6">Lab</h2>
        <p className="max-w-prose text-lead text-muted md:col-span-6 md:pt-3">
          Small tools I built for myself. Most of them run every day, a few of them for free.
        </p>
      </Reveal>

      <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {lab.map((item, i) => (
          <Reveal as="li" key={item.id} delay={i * 0.06} className="flex flex-col">
            {item.image ? (
              <div className="overflow-hidden rounded-xl border border-line bg-surface">
                <img
                  src={item.image.src}
                  alt={item.image.alt}
                  loading="lazy"
                  decoding="async"
                  className={`aspect-[16/10] w-full ${
                    item.image.fit === "contain" ? "object-contain p-3" : "object-cover object-top"
                  }`}
                />
              </div>
            ) : item.visual ? (
              <Visual name={item.visual} compact />
            ) : null}
            <h3 className="mt-5 text-display-s">{item.title}</h3>
            <p className="mt-2 text-[0.97rem] leading-relaxed text-muted">{item.summary}</p>
            <p className="meta mt-4">{item.stack.join(" · ")}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.88rem]">
              {item.status && <span className="text-ink">{item.status}</span>}
              {item.link && (
                <a
                  href={item.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-muted transition-colors hover:text-signal"
                >
                  {item.link.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

export default Lab;
