import { ArrowRight, RotateCcw } from "lucide-react";

export interface FlowStep {
  label: string;
  emphasis?: boolean;
}

interface FlowProps {
  title: string;
  steps: FlowStep[];
  note?: string;
  compact?: boolean;
  className?: string;
}

const dots = {
  backgroundImage: "radial-gradient(oklch(var(--line) / 0.9) 1px, transparent 1px)",
  backgroundSize: "18px 18px",
};

/** A pipeline drawn in HTML: used where real screenshots can't be shown. */
const Flow = ({ title, steps, note, compact = false, className = "" }: FlowProps) => (
  <figure
    role="img"
    aria-label={`${title}: ${steps.map((s) => s.label).join(", then ")}${note ? `. ${note}` : ""}`}
    className={`relative flex w-full flex-col justify-center overflow-hidden rounded-xl border border-line bg-surface ${
      compact ? "aspect-[16/10] p-5" : "min-h-[280px] p-6 sm:p-10 md:aspect-[16/10]"
    } ${className}`}
    style={dots}
  >
    <p className={`meta ${compact ? "mb-3" : "mb-6"}`}>{title}</p>
    <ol className={`flex flex-wrap items-center ${compact ? "gap-x-1.5 gap-y-2" : "gap-x-2 gap-y-3"}`}>
      {steps.map((step, i) => (
        <li key={`${i}-${step.label}`} className="flex items-center gap-1.5 sm:gap-2">
          <span
            className={`rounded-lg border ${compact ? "px-2 py-1" : "px-3 py-2"} ${
              step.emphasis ? "border-signal/60 bg-signal/10" : "border-line bg-bg"
            }`}
          >
            {!compact && (
              <span className="block font-mono text-[0.68rem] leading-4 text-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
            )}
            <span className={`block text-ink ${compact ? "text-[0.8rem] leading-5" : "text-[0.95rem] leading-6"}`}>
              {step.label}
            </span>
          </span>
          {i < steps.length - 1 && (
            <ArrowRight aria-hidden className={`shrink-0 text-faint ${compact ? "h-3 w-3" : "h-4 w-4 max-sm:hidden"}`} />
          )}
        </li>
      ))}
    </ol>
    {note && (
      <p className={`flex items-start gap-2 text-muted ${compact ? "mt-3 text-[0.78rem] leading-5" : "mt-6 text-sm"}`}>
        <RotateCcw aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0 text-signal" />
        {note}
      </p>
    )}
  </figure>
);

export default Flow;
