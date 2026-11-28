import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { asset } from "../../lib/asset";
import Reveal from "../ui/Reveal";

const UniversityTeaser = () => (
  <section className="border-t border-line py-section">
    <div className="page-x">
      <Reveal>
        <Link
          to="/university"
          className="group grid overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-ink/30 md:grid-cols-2"
        >
          <div className="flex flex-col justify-between gap-10 p-8 sm:p-12">
            <div>
              <p className="meta">DTU · HKUST · Politecnico di Torino</p>
              <h2 className="mt-4 text-display-m">Before industry: research at DTU</h2>
              <p className="mt-5 max-w-[46ch] text-muted">
                Computer vision, diffusion models, network science and UX research from my MSc,
                including a thesis on 47 million real grocery baskets. All of it, kept in one place.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors group-hover:text-signal">
              Open the university archive
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </span>
          </div>
          <div className="relative min-h-[240px] bg-bg">
            <img
              src={asset("university/thesis-network.webp")}
              alt="3D network of food communities from the MSc thesis"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out-quart group-hover:scale-[1.03]"
            />
          </div>
        </Link>
      </Reveal>
    </div>
  </section>
);

export default UniversityTeaser;
