import { capabilities } from "../../data/profile";
import Reveal from "../ui/Reveal";

const Capabilities = () => (
  <section id="capabilities" className="scroll-mt-20 border-t border-line py-section">
    <div className="page-x grid gap-14 lg:grid-cols-12">
      <Reveal className="lg:col-span-4">
        <h2 className="text-display-l">Toolbox</h2>
        <p className="mt-6 max-w-[36ch] text-muted">
          What I reach for, grouped by the job it does. Picked per project, not per trend.
        </p>
      </Reveal>
      <div className="grid gap-12 sm:grid-cols-3 lg:col-span-8">
        {capabilities.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.07}>
            <h3 className="text-display-s">{group.title}</h3>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {group.items.map((item) => (
                <li key={item} className="py-2.5 text-[0.95rem] text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Capabilities;
