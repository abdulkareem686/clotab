#!/usr/bin/env node
/**
 * Static internal-link audit.
 *
 * Collects every internal href rendered by the source (plus sitemap entries) and
 * verifies each one resolves to a page file, a known dynamic route backed by real
 * content data, or a public asset. Runs without a browser so it can sit in CI.
 *
 *   node scripts/check-links.mjs
 */

import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const srcDir = path.join(root, "src");

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

const files = walk(srcDir);
const tsxFiles = files.filter((file) => file.endsWith(".tsx") || file.endsWith(".ts"));

/** Slugs declared in the data modules, grouped by the data file that owns them. */
function slugsFrom(fileName) {
  const file = files.find((candidate) => candidate.endsWith(fileName));
  if (!file) return [];
  const source = readFileSync(file, "utf8");
  return [...source.matchAll(/slug:\s*"([a-z0-9-]+)"/g)].map((match) => match[1]);
}

const aboutSlugs = slugsFrom("about.ts");
const serviceSlugs = [
  ...slugsFrom("core.ts"),
  ...slugsFrom("specialized.ts"),
];
const projectSlugs = slugsFrom("projects.ts");

/** Static routes discovered from the app directory. */
const appDir = path.join(srcDir, "app");
const pageRoutes = new Set();
for (const file of walk(appDir)) {
  if (!file.endsWith(`${path.sep}page.tsx`)) continue;
  const rel = path.relative(appDir, path.dirname(file)).split(path.sep).join("/");
  if (rel === "" || rel === ".") pageRoutes.add("/");
  else if (rel.includes("[")) continue;
  else pageRoutes.add(`/${rel}`);
}

const dynamicRoutes = {
  "/about/": new Set(aboutSlugs),
  "/services/": new Set(serviceSlugs),
  "/work/": new Set(projectSlugs),
};

const publicDir = path.join(root, "public");

/* Every internal path emitted by the source: JSX `href=`, data `href:`, and
   sitemap `path:` strings. Template literals with interpolations are expanded
   against the known slug sets below. */
const patterns = [
  /href=(?:"([^"]+)"|\{`([^`]+)`\})/g,
  /href:\s*"([^"]+)"/g,
  /path:\s*"(\/[^"]*)"/g,
];

const templatePatterns = [
  { regex: /`\/about\/\$\{[^}]+\}`/g, prefix: "/about/", slugs: aboutSlugs },
  { regex: /`\/services\/\$\{[^}]+\}`/g, prefix: "/services/", slugs: serviceSlugs },
  { regex: /`\/work\/\$\{[^}]+\}`/g, prefix: "/work/", slugs: projectSlugs },
];

const links = new Set();

for (const file of tsxFiles) {
  const source = readFileSync(file, "utf8");

  for (const pattern of patterns) {
    for (const match of source.matchAll(pattern)) {
      const value = match[1] ?? "";
      if (value.startsWith("/") && !value.includes("${")) {
        links.add(value.split("#")[0].split("?")[0]);
      }
    }
  }

  for (const template of templatePatterns) {
    if (template.regex.test(source)) {
      for (const slug of template.slugs) links.add(`${template.prefix}${slug}`);
    }
    template.regex.lastIndex = 0;
  }
}

const problems = [];
const checked = [];

for (const link of [...links].sort()) {
  if (link === "" || link === "/") {
    checked.push([link, "home"]);
    continue;
  }

  if (pageRoutes.has(link)) {
    checked.push([link, "static route"]);
    continue;
  }

  const dynamicMatch = Object.entries(dynamicRoutes).find(([prefix]) => link.startsWith(prefix));
  if (dynamicMatch) {
    const [prefix, slugs] = dynamicMatch;
    const slug = link.slice(prefix.length);
    if (slugs.has(slug)) checked.push([link, "dynamic route"]);
    else problems.push(`Unknown ${prefix}slug: ${link}`);
    continue;
  }

  if (existsSync(path.join(publicDir, link.replace(/^\//, "")))) {
    checked.push([link, "public asset"]);
    continue;
  }

  problems.push(`No route or asset for: ${link}`);
}

console.log(`Checked ${checked.length} internal links.`);

if (problems.length > 0) {
  console.error("\nBroken or unresolved internal links:");
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}

console.log("All internal links resolve.");
