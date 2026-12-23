import sharp from "sharp";
import { writeFileSync } from "node:fs";

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#061524"/>
  <circle cx="980" cy="120" r="180" fill="#3BB5A0" opacity="0.12"/>
  <circle cx="180" cy="520" r="160" fill="#196571" opacity="0.18"/>
  <g transform="translate(88,168) scale(1.7)">
    <rect x="0" y="0" width="72" height="72" rx="14.5" fill="#032947"/>
    <rect x="46" y="0" width="72" height="72" rx="14.5" fill="#3BB5A0"/>
    <defs>
      <clipPath id="left">
        <rect x="0" y="0" width="72" height="72" rx="14.5"/>
      </clipPath>
    </defs>
    <g clip-path="url(#left)">
      <rect x="46" y="0" width="72" height="72" rx="14.5" fill="#196571"/>
    </g>
  </g>
  <text x="320" y="250" fill="#F4F7FA" font-family="Arial, Helvetica, sans-serif" font-size="84" font-weight="800">EESA</text>
  <text x="88" y="390" fill="#F4F7FA" font-family="Arial, Helvetica, sans-serif" font-size="36" font-weight="600">Engineering the Future of Digital Business.</text>
  <text x="88" y="445" fill="#3BB5A0" font-family="Arial, Helvetica, sans-serif" font-size="22">Software · AI · Cloud · Enterprise  |  UAE · GCC · International</text>
  <text x="88" y="540" fill="#F4F7FA" opacity="0.7" font-family="Arial, Helvetica, sans-serif" font-size="20">EESA Information Technology LLC  ·  eesallc.com</text>
</svg>`;

writeFileSync(new URL("../public/og-image.svg", import.meta.url), svg);

const png = await sharp(Buffer.from(svg)).png().toBuffer();
writeFileSync(new URL("../public/og-image.png", import.meta.url), png);
console.log("Wrote public/og-image.png");
