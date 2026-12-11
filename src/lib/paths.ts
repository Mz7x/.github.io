/**
 * Every internal link goes through withBase(), so the site works both at a
 * domain root (https://mz7x.github.io/) and under a sub-path
 * (https://mz7x.github.io/some-repo/). The base comes from astro.config.mjs,
 * or from the deploy workflow's --base flag.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, "");

/** True for absolute URLs (https:, mailto:, …) and in-page anchors. */
export function isExternal(href: string): boolean {
  return /^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("//");
}

/** Prefix a site-relative path ("/essays/") with the base path. */
export function withBase(path: string): string {
  if (!path || isExternal(path) || path.startsWith("#")) return path;
  return `${BASE}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Path without the base, for comparing against nav hrefs. */
export function stripBase(pathname: string): string {
  const p = BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  return p || "/";
}

/** Is `href` (a nav path like "/essays/") the current section? */
export function isCurrent(pathname: string, href: string): boolean {
  const here = stripBase(pathname).replace(/\/+$/, "") || "/";
  const target = href.replace(/\/+$/, "") || "/";
  if (target === "/") return here === "/";
  return here === target || here.startsWith(`${target}/`);
}

/** Turn a sidebar link into a real href (bare email addresses become mailto:). */
export function linkHref(href: string): string {
  if (/^[^\s@/:]+@[^\s@/]+\.[^\s@/]+$/.test(href)) return `mailto:${href}`;
  return withBase(href);
}
