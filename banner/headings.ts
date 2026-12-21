// Draws the section headings of the README in dots.
//
//   npx tsx banner/headings.ts
//
// Each one is the title and a dotted line, with a light that runs along the line.

import { writeFileSync } from "node:fs";
import { FONT } from "./font.ts";

const TITLES = ["skills", "packages", "projects", "contributions", "education"];
const COLS = 120;
const ROWS = 9;
const CELL = 4;
const LINE = 7; // the row of the dotted line, level with the foot of the letters

const dot = (x: number, y: number) => `M${x} ${y}h0`;

function svg(title: string, colors: { ink: string; mute: string; hot: string }): string {
  let x = 0;
  let letters = "";
  for (const letter of title.toUpperCase()) {
    const glyph = FONT[letter]!;
    glyph.forEach((row, y) => [...row].forEach((on, dx) => on === "#" && (letters += dot(x + dx, y + 1))));
    x += glyph[0]!.length + 1;
  }
  const from = x + 1 + ((x + 1) % 2);
  const steps = Math.floor((COLS - from) / 2);
  const line = Array.from({ length: steps }, (_, i) => dot(from + i * 2, LINE)).join("");
  const light = [0, 2, 4].map((dx) => dot(from + dx, LINE)).join("");
  const [width, height] = [COLS * CELL, ROWS * CELL];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${title}">
<style>
path{fill:none;stroke-linecap:round}
.a{stroke:${colors.ink};stroke-width:.8}.b{stroke:${colors.mute};stroke-width:.4}.c{stroke:${colors.hot};stroke-width:.8}
.c{animation:c ${(steps / 10).toFixed(1)}s steps(${steps - 3}) infinite}
@keyframes c{to{transform:translateX(${(steps - 3) * 2}px)}}
@media (prefers-reduced-motion:reduce){.c{animation:none}}
</style>
<g transform="translate(${CELL / 2} ${CELL / 2}) scale(${CELL})"><path class="a" d="${letters}"/><path class="b" d="${line}"/><path class="c" d="${light}"/></g>
</svg>
`;
}

const themes = {
  light: { ink: "#1f2a3a", mute: "#7d8794", hot: "#c2410c" },
  dark: { ink: "#e6e3dc", mute: "#7f8996", hot: "#f0764a" },
};
for (const [theme, colors] of Object.entries(themes)) {
  for (const title of TITLES) {
    writeFileSync(new URL(`${title}-${theme}.svg`, import.meta.url), svg(title, colors));
  }
}
