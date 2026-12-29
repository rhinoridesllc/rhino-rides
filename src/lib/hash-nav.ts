export function isHomePath(pathname = window.location.pathname) {
  return (pathname.replace(/\/+$/, "") || "/") === "/";
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function headerOffset() {
  const header = document.querySelector("header");
  return header ? Math.ceil(header.getBoundingClientRect().height) : 0;
}

export function scrollToSection(target: HTMLElement) {
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset());
  window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

export function scrollToHash(hash: string) {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  if (!id || id === "top") {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    return true;
  }
  const target = document.getElementById(id);
  if (!target) return false;
  scrollToSection(target);
  return true;
}

/** Homepage section links only. Real pages such as /policies stay untouched. */
export function homeSectionId(href: string) {
  let url: URL;
  try {
    url = new URL(href, window.location.origin);
  } catch {
    return null;
  }
  if (url.origin !== window.location.origin) return null;
  if ((url.pathname.replace(/\/+$/, "") || "/") !== "/") return null;
  if (!url.hash) return null;
  return decodeURIComponent(url.hash.slice(1));
}
