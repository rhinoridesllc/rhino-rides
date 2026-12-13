/** Old WordPress URLs that should permanently land on the homepage. */
export const LEGACY_REDIRECT_TARGET = "https://rhinoridesllc.com/";

export const LEGACY_REDIRECT_PATHS = [
  "/hamptonroads",
  "/hamptonroads-ceramic",
  "/hamptonroads-services",
  "/hamptonroads-contactus",
  "/hamptonroadsextra",
  "/careers",
  "/terms-and-conditions",
  "/about",
  "/about-us",
  "/services",
  "/contact",
  "/contact-us",
  "/gallery",
  "/blog",
  "/education",
  "/landing",
];

const LEGACY = new Set(LEGACY_REDIRECT_PATHS);

/** Pathname with or without a trailing slash. Returns the homepage, or "". */
/** @param {string} pathname */
export function legacyRedirectTarget(pathname) {
  const path = String(pathname ?? "/");
  const bare = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return LEGACY.has(bare) ? LEGACY_REDIRECT_TARGET : "";
}
