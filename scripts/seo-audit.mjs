import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const outDir = join(process.cwd(), "out");
const errors = [];
const titles = new Map();
const descriptions = new Map();

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, files);
    else files.push(path);
  }
  return files;
}

function attr(html, regex) {
  const match = html.match(regex);
  return match ? match[1] : "";
}

function all(html, regex) {
  return [...html.matchAll(regex)].map((match) => match[1]);
}

function resolveHref(href, fromFile) {
  if (!href || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("http") || href.startsWith("#")) {
    return true;
  }
  const clean = href.split("#")[0].split("?")[0];
  if (!clean) return true;
  const target = clean.startsWith("/") ? join(outDir, clean) : join(fromFile, "..", clean);
  const candidates = [
    target,
    `${target}.html`,
    join(target, "index.html"),
    target.endsWith("/") ? join(target, "index.html") : "",
  ].filter(Boolean);
  return candidates.some((candidate) => existsSync(candidate));
}

if (!existsSync(outDir)) {
  console.error("out/ is missing. Run npm run build first.");
  process.exit(1);
}

const htmlFiles = walk(outDir).filter((file) => {
  if (!file.endsWith(".html")) return false;
  const rel = relative(outDir, file);
  return rel !== "404.html" && !rel.startsWith("404/") && !rel.startsWith("_not-found/");
});

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const rel = relative(outDir, file);
  const title = attr(html, /<title>([^<]*)<\/title>/i);
  const description = attr(html, /<meta[^>]+name="description"[^>]+content="([^"]*)"/i) ||
    attr(html, /<meta[^>]+content="([^"]*)"[^>]+name="description"/i);
  const canonical = attr(html, /<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i) ||
    attr(html, /<link[^>]+href="([^"]*)"[^>]+rel="canonical"/i);
  const h1s = html.match(/<h1[\s>]/gi) ?? [];

  if (!title) errors.push(`${rel}: missing title`);
  if (!description) errors.push(`${rel}: missing description`);
  if (title && (title.length < 50 || title.length > 60) && !rel.includes("404")) {
    errors.push(`${rel}: title length ${title.length} (${title})`);
  }
  if (description && (description.length < 140 || description.length > 160) && !rel.includes("404")) {
    errors.push(`${rel}: description length ${description.length}`);
  }
  if (titles.has(title)) errors.push(`${rel}: duplicate title also on ${titles.get(title)}`);
  else if (title) titles.set(title, rel);
  if (descriptions.has(description)) errors.push(`${rel}: duplicate description also on ${descriptions.get(description)}`);
  else if (description) descriptions.set(description, rel);

  if (!canonical.startsWith("https://eesallc.com") || (!canonical.endsWith("/") && canonical !== "https://eesallc.com")) {
    errors.push(`${rel}: canonical ${canonical}`);
  }

  for (const lang of ["en-AE", "ar-AE", "x-default"]) {
    if (!html.toLowerCase().includes(`hreflang="${lang.toLowerCase()}"`)) {
      errors.push(`${rel}: missing hreflang ${lang}`);
    }
  }

  for (const tag of ["og:title", "og:description", "og:url", "og:image", "og:locale", "twitter:card", "twitter:title", "twitter:description", "twitter:image"]) {
    if (!html.includes(tag)) errors.push(`${rel}: missing ${tag}`);
  }
  if (!html.includes("summary_large_image")) errors.push(`${rel}: missing twitter summary_large_image`);
  if (!html.includes('content="index, follow"') && !html.includes("index, follow")) {
    errors.push(`${rel}: missing robots index,follow`);
  }

  const jsonBlocks = all(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi);
  if (jsonBlocks.length === 0) errors.push(`${rel}: missing JSON-LD`);
  for (const block of jsonBlocks) {
    try {
      const data = JSON.parse(block);
      const raw = JSON.stringify(data);
      if (raw.includes("aggregateRating") || raw.includes('"review"') || raw.includes("streetAddress")) {
        errors.push(`${rel}: fabricated JSON-LD field`);
      }
    } catch (error) {
      errors.push(`${rel}: JSON-LD parse error ${error.message}`);
    }
  }

  if (h1s.length !== 1) errors.push(`${rel}: expected 1 h1, found ${h1s.length}`);

  for (const href of all(html, /href="([^"]+)"/gi)) {
    if (!resolveHref(href, file)) errors.push(`${rel}: broken href ${href}`);
  }
}

const required = ["sitemap.xml", "robots.txt", "llms.txt", "llms-full.txt", "site.webmanifest"];
for (const name of required) {
  if (!existsSync(join(outDir, name))) errors.push(`missing out/${name}`);
}

if (existsSync(join(outDir, "sitemap.xml"))) {
  const sitemap = readFileSync(join(outDir, "sitemap.xml"), "utf8");
  const urls = all(sitemap, /<loc>([^<]+)<\/loc>/g);
  if (urls.length < 24) errors.push(`sitemap has ${urls.length} urls`);
  for (const url of urls) {
    const path = url.replace("https://eesallc.com", "") || "/";
    const file = path === "/" ? join(outDir, "index.html") : join(outDir, path, "index.html");
    if (!existsSync(file)) errors.push(`sitemap url missing in out: ${url}`);
  }
  if (!sitemap.includes("en-AE") || !sitemap.includes("ar-AE") || !sitemap.includes("x-default")) {
    errors.push("sitemap missing hreflang alternates");
  }
}

if (existsSync(join(outDir, "robots.txt"))) {
  const robots = readFileSync(join(outDir, "robots.txt"), "utf8");
  for (const agent of ["Googlebot", "Bingbot", "Applebot", "OAI-SearchBot", "GPTBot", "PerplexityBot", "ClaudeBot", "ChatGPT-User"]) {
    if (!robots.includes(agent)) errors.push(`robots missing ${agent}`);
  }
  if (!robots.includes("https://eesallc.com/sitemap.xml")) errors.push("robots missing sitemap");
}

console.log(`Audited ${htmlFiles.length} HTML files`);
if (errors.length) {
  console.error(errors.join("\n"));
  console.error(`errors = ${errors.length}`);
  process.exit(1);
}
console.log("errors = 0");
