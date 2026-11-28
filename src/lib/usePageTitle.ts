import { useEffect } from "react";

const BASE = "Leonardo Rodovero · AI Engineer";

/** Sets document.title per route, so shared links and tabs read well. */
export const usePageTitle = (title?: string) => {
  useEffect(() => {
    document.title = title ? `${title} · Leonardo Rodovero` : BASE;
  }, [title]);
};
