// Generates favicon.ico + one adaptive SVG favicon per theme.
// Run with `bun run favicon` after changing the logo or theme accents.

import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import pngToIco from "png-to-ico";

const root = process.cwd();

const hanSource = await readFile(join(root, "lib/han-logo.ts"), "utf8");
const subpaths = [
  ...hanSource.matchAll(/"(M[^"]+?Z)"/g),
].map((m) => m[1]);
const viewBoxMatch = hanSource.match(/HAN_VIEWBOX\s*=\s*"([^"]+)"/);
if (!subpaths.length || !viewBoxMatch) {
  throw new Error("could not parse lib/han-logo.ts");
}
const viewBox = viewBoxMatch[1];
const d = subpaths.join(" ");

// Keep in sync with theme tokens in app/globals.css.
const THEMES = {
  hanji: { fg: "#b84a39", bg: "#f5efe4" },
  celadon: { fg: "#b84a39", bg: "#eee7d2" },
  lacquer: { fg: "#e2a24a", bg: "#0f1510" },
  "seoul-night": { fg: "#ff3d8c", bg: "#0a0e1f" },
};

function themedSvg(fg) {
  // Transparent bg so it looks right on any browser chrome.
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">
  <path fill="${fg}" fill-rule="evenodd" d="${d}"/>
</svg>
`;
}

function icoTile(size, bg, fg) {
  const inset = Math.round(size * 0.12);
  const inner = size - inset * 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="${bg}"/>
  <svg x="${inset}" y="${inset}" width="${inner}" height="${inner}" viewBox="${viewBox}" preserveAspectRatio="xMidYMid meet">
    <path d="${d}" fill="${fg}" fill-rule="evenodd"/>
  </svg>
</svg>`;
}

await Promise.all(
  Object.entries(THEMES).map(([id, { fg }]) =>
    writeFile(join(root, `public/favicons/${id}.svg`), themedSvg(fg)),
  ),
);
console.log(`wrote ${Object.keys(THEMES).length} themed SVG favicons`);

const sizes = [16, 32, 48];
const { bg, fg } = THEMES.hanji;
const pngs = await Promise.all(
  sizes.map((s) => sharp(Buffer.from(icoTile(s, bg, fg))).png().toBuffer()),
);
const ico = await pngToIco(pngs);
await writeFile(join(root, "app/favicon.ico"), ico);
console.log(`wrote app/favicon.ico (${sizes.join(", ")}px, hanji fallback)`);
