/**
 * Resolve a file in /public/assets against the deploy base path (/my-website/).
 * The fallback keeps this importable from vite.config.ts, where import.meta.env is undefined.
 */
const BASE: string = import.meta.env?.BASE_URL ?? "/my-website/";

export const asset = (path: string) => `${BASE}assets/${path.replace(/^\/+/, "")}`;
