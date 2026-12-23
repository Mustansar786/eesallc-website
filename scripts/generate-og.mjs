import sharp from "sharp";
import { writeFileSync, mkdirSync, existsSync } from "node:fs";

const fontDir = new URL("../.og-fonts/", import.meta.url);
mkdirSync(fontDir, { recursive: true });

async function ensureInterTight() {
  const dest = new URL("../.og-fonts/InterTight-SemiBold.ttf", import.meta.url);
  if (existsSync(dest)) return dest;
  const css = await fetch(
    "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600&display=swap",
    { headers: { "User-Agent": "Mozilla/5.0" } },
  ).then((res) => res.text());
  const match = css.match(/url\((https:[^)]+)\)/);
  if (!match) throw new Error("Could not resolve Inter Tight font URL");
  const buf = Buffer.from(await fetch(match[1]).then((res) => res.arrayBuffer()));
  writeFileSync(dest, buf);
  return dest;
}

await ensureInterTight();

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#0B0B0C"/>
  <circle cx="980" cy="120" r="180" fill="#E3261B" opacity="0.12"/>
  <g transform="translate(88,168) scale(1.7)">
    <rect x="0" y="0" width="72" height="72" rx="16" fill="#E8423E"/>
    <rect x="46" y="0" width="72" height="72" rx="16" fill="#3AB5A0" fill-opacity="0.82"/>
  </g>
  <text x="320" y="250" fill="#FFFFFF" font-family="Inter Tight, Arial, Helvetica, sans-serif" font-size="84" font-weight="700" letter-spacing="13">EESA</text>
  <circle cx="568" cy="188" r="7" fill="#E8423E"/>
  <text x="88" y="390" fill="#FFFFFF" font-family="Inter Tight, Arial, Helvetica, sans-serif" font-size="36" font-weight="600">Engineering the Future of Digital Business.</text>
  <text x="88" y="445" fill="#E3261B" font-family="Inter Tight, Arial, Helvetica, sans-serif" font-size="22">Software · AI · Cloud · Enterprise  |  UAE · GCC · International</text>
  <text x="88" y="540" fill="#FFFFFF" opacity="0.7" font-family="Inter Tight, Arial, Helvetica, sans-serif" font-size="20">E E S A INFORMATION TECHNOLOGY L.L.C S.O.C  ·  eesallc.com</text>
</svg>`;

writeFileSync(new URL("../public/og-image.svg", import.meta.url), svg);

const png = await sharp(Buffer.from(svg)).png().toBuffer();
writeFileSync(new URL("../public/og-image.png", import.meta.url), png);
console.log("Wrote public/og-image.png");
