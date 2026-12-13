import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

/**
 * The SSR build links its own hashed stylesheet, which is not copied to
 * public/. Point every server reference at the client file that is actually served.
 */
export function linkExistingStylesheet(root = process.cwd()) {
  const assetsDir = join(root, ".output/public/assets");
  const clientCss = readdirSync(assetsDir).find((name) => /^styles-.*\.css$/.test(name));
  if (!clientCss) return "";
  const href = `/assets/${clientCss}`;
  const serverDir = join(root, ".output/server");

  const visit = (dir) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) {
        visit(path);
        continue;
      }
      if (!/\.(?:mjs|js|html)$/.test(name)) continue;
      const text = readFileSync(path, "utf8");
      const next = text.replace(/\/assets\/styles-[A-Za-z0-9_-]+\.css/g, href);
      if (next !== text) writeFileSync(path, next);
    }
  };

  visit(serverDir);
  return clientCss;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const file = linkExistingStylesheet();
  if (!file) {
    console.error("[site-css] client stylesheet was not written");
    process.exit(1);
  }
  console.log(`[site-css] HTML links /assets/${file}`);
}
