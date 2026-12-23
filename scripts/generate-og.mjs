import sharp from "sharp";
import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const fontDir = new URL("../.og-fonts/", import.meta.url);
mkdirSync(fontDir, { recursive: true });

async function ensureRubik() {
  const dest = new URL("../.og-fonts/Rubik-Bold.ttf", import.meta.url);
  if (existsSync(dest)) return dest;
  const css = await fetch(
    "https://fonts.googleapis.com/css2?family=Rubik:wght@500;700&display=swap",
    { headers: { "User-Agent": "Mozilla/5.0" } },
  ).then((res) => res.text());
  const match = css.match(/url\((https:[^)]+)\)/);
  if (!match) throw new Error("Could not resolve Rubik font URL");
  const buf = Buffer.from(await fetch(match[1]).then((res) => res.arrayBuffer()));
  writeFileSync(dest, buf);
  return dest;
}

await ensureRubik();

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0B1530"/>
      <stop offset="48%" stop-color="#122454"/>
      <stop offset="100%" stop-color="#0D1B3E"/>
    </linearGradient>
    <linearGradient id="left" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#2D62FF"/>
      <stop offset="100%" stop-color="#4F46E5"/>
    </linearGradient>
    <linearGradient id="right" x1="46" y1="0" x2="118" y2="72" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#00D4B8"/>
      <stop offset="100%" stop-color="#0EA5E9"/>
    </linearGradient>
    <linearGradient id="overlap" x1="46" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#1DA8F0"/>
      <stop offset="100%" stop-color="#67E8F9"/>
    </linearGradient>
    <linearGradient id="word" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#67E8F9"/>
    </linearGradient>
    <clipPath id="leftClip">
      <rect x="0" y="0" width="72" height="72" rx="14.5"/>
    </clipPath>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="980" cy="110" r="210" fill="#2D62FF" opacity="0.22"/>
  <circle cx="160" cy="540" r="180" fill="#00D4B8" opacity="0.16"/>
  <circle cx="720" cy="520" r="160" fill="#7C3AED" opacity="0.16"/>
  <g transform="translate(88,168) scale(1.7)">
    <rect x="0" y="0" width="72" height="72" rx="14.5" fill="url(#left)"/>
    <rect x="46" y="0" width="72" height="72" rx="14.5" fill="url(#right)"/>
    <g clip-path="url(#leftClip)">
      <rect x="46" y="0" width="72" height="72" rx="14.5" fill="url(#overlap)" opacity="0.92"/>
    </g>
  </g>
  <text x="320" y="250" fill="url(#word)" font-family="Rubik, Arial, Helvetica, sans-serif" font-size="84" font-weight="700">EESA</text>
  <text x="88" y="390" fill="#F6F8FC" font-family="Rubik, Arial, Helvetica, sans-serif" font-size="36" font-weight="600">Engineering the Future of Digital Business.</text>
  <text x="88" y="445" fill="#67E8F9" font-family="Rubik, Arial, Helvetica, sans-serif" font-size="22">Software · AI · Cloud · Enterprise  |  UAE · GCC · International</text>
  <text x="88" y="540" fill="#F6F8FC" opacity="0.72" font-family="Rubik, Arial, Helvetica, sans-serif" font-size="20">EESA Information Technology LLC  ·  eesallc.com</text>
</svg>`;

writeFileSync(new URL("../public/og-image.svg", import.meta.url), svg);

const png = await sharp(Buffer.from(svg)).png().toBuffer();
writeFileSync(new URL("../public/og-image.png", import.meta.url), png);
console.log("Wrote public/og-image.png");
void root;
