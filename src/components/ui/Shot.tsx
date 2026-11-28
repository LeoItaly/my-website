import type { WorkImage } from "../../data/work";

interface ShotProps {
  image: WorkImage;
  className?: string;
  eager?: boolean;
}

/** A real screenshot in a quiet frame: browser-shaped for desktop, phone-shaped for mobile. */
const Shot = ({ image, className = "", eager = false }: ShotProps) => {
  if (image.kind === "mobile") {
    const w = image.w ?? 640;
    const h = image.h ?? 1386;
    return (
      <div
        className={`mx-auto w-full max-w-[300px] rounded-[2.1rem] border border-line bg-raised p-2 ${className}`}
      >
        <img
          src={image.src}
          alt={image.alt}
          width={w}
          height={h}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          style={{ aspectRatio: `${w} / ${h}` }}
          className="w-full rounded-[1.65rem] bg-surface object-cover object-top"
        />
      </div>
    );
  }

  const w = image.w ?? 1600;
  const h = image.h ?? 1000;
  // Small source images are shown at their natural width instead of being upscaled.
  const natural = w < 1200;
  return (
    <div
      className={`overflow-hidden rounded-xl border border-line bg-surface ${natural ? "mx-auto" : ""} ${className}`}
      style={natural ? { maxWidth: w } : undefined}
    >
      <img
        src={image.src}
        alt={image.alt}
        width={w}
        height={h}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        style={{ aspectRatio: `${w} / ${h}` }}
        className="w-full object-cover object-top"
      />
    </div>
  );
};

export default Shot;
