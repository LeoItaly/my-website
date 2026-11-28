import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { profile } from "../../data/profile";
import { asset } from "../../lib/asset";

const ease = [0.16, 1, 0.3, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

// Three real screens, fanned like prints on a desk.
const prints = [
  { src: asset("work/candidcheck/cover.webp"), alt: "CandidCheck candidate report", rotate: -4, x: "0%", y: "18%", z: 1 },
  { src: asset("work/vidapiena/cover.webp"), alt: "Vida Piena website", rotate: 3, x: "22%", y: "0%", z: 2 },
  { src: asset("work/proof/cover.webp"), alt: "PROOF brand website", rotate: -1.5, x: "10%", y: "44%", z: 3 },
];

const Hero = () => (
  <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40 lg:pb-28">
    <div className="page-x grid items-center gap-14 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <motion.p {...rise(0)} className="meta mb-6">
          {profile.title} · MSc Human-Centered AI, DTU · {profile.location}
        </motion.p>
        <motion.h1 {...rise(0.08)} className="text-display-xl font-[700]">
          I build custom <span className="text-signal">AI agents</span> that take the
          repetitive work off your team.
        </motion.h1>
        <motion.p {...rise(0.2)} className="mt-8 max-w-[52ch] text-lead text-muted">
          {profile.intro}
        </motion.p>
        <motion.div {...rise(0.3)} className="mt-10 flex flex-wrap items-center gap-3">
          <Link to="/#work" className="btn-signal">
            See the work <ArrowDown className="h-4 w-4" aria-hidden />
          </Link>
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            Résumé
          </a>
          <Link to="/#contact" className="link-underline ml-2 text-[0.95rem] text-muted hover:text-ink">
            Get in touch
          </Link>
        </motion.div>
      </div>

      <div aria-hidden className="relative hidden aspect-[5/4] lg:col-span-5 lg:block">
        {prints.map((p, i) => (
          <motion.div
            key={p.src}
            initial={{ opacity: 0, y: 40, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: p.rotate }}
            transition={{ duration: 1.1, delay: 0.25 + i * 0.12, ease }}
            className="absolute w-[78%] overflow-hidden rounded-lg border border-line bg-surface shadow-[0_30px_60px_-30px_oklch(0_0_0/0.55)]"
            style={{ left: p.x, top: p.y, zIndex: p.z }}
          >
            <img src={p.src} alt="" className="aspect-[16/10] w-full object-cover object-top" />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Hero;
