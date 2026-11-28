import { isVisual, type GalleryItem } from "../../data/work";
import Shot from "./Shot";
import Visual from "../visuals/Visual";

/** Renders a gallery item: a real screenshot or a code-drawn visual. */
const Media = ({ item, eager, className }: { item: GalleryItem; eager?: boolean; className?: string }) =>
  isVisual(item) ? (
    <Visual name={item.visual} className={className} />
  ) : (
    <Shot image={item} eager={eager} className={className} />
  );

export default Media;
