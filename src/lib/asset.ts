/** Resolve a file in /public/assets against the deploy base path (/my-website/). */
export const asset = (path: string) =>
  `${import.meta.env.BASE_URL}assets/${path.replace(/^\/+/, "")}`;
