/** Old WordPress URLs. /about, /contact, and /terms are real pages now. */
export const LEGACY_REDIRECT_TARGET = "https://rhinoridesllc.com/";

const HOME = [
  "/hamptonroads",
  "/hamptonroads-ceramic",
  "/hamptonroads-services",
  "/hamptonroadsextra",
  "/careers",
  "/services",
  "/gallery",
  "/blog",
  "/education",
  "/landing",
  "/home",
];

/** pathname -> absolute or site path */
export const LEGACY_REDIRECTS = Object.fromEntries([
  ...HOME.map((path) => [path, LEGACY_REDIRECT_TARGET]),
  ["/about-us", "/about"],
  ["/contact-us", "/contact"],
  ["/hamptonroads-contactus", "/contact"],
  ["/terms-and-conditions", "/terms"],
]);

export const LEGACY_REDIRECT_PATHS = Object.keys(LEGACY_REDIRECTS);

/** Pathname with or without a trailing slash. Returns a redirect target, or "". */
/** @param {string} pathname */
export function legacyRedirectTarget(pathname) {
  const path = String(pathname ?? "/");
  const bare = path.length > 1 ? path.replace(/\/+$/, "") : path;
  if (bare === "/coastalmaine" || bare.startsWith("/coastalmaine/")) {
    return LEGACY_REDIRECT_TARGET;
  }
  return LEGACY_REDIRECTS[bare] ?? "";
}
