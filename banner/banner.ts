// Draws the banner at the top of the README: an animation made of dots on a character grid.
//
//   npx tsx banner/banner.ts
//
// Agent actions come in from the left, out of line. The gate stops the bad ones, and the rest
// leave in order. Every frame is a set of dots in a few sizes (. • ●), and the frames are shown
// in turn with CSS, so it plays on GitHub with no script, GIF or outside service.

import { writeFileSync } from "node:fs";

const COLS = 120;
const ROWS = 36;
const CELL = 8;
const FRAMES = 64;
const FPS = 12;

const LANES = 9;
const LANE_TOP = 16;
const LANE_GAP = 2;
const SLOT = 4; // one action every 4 columns
const SLOTS = FRAMES / SLOT; // the pattern repeats after FRAMES columns, so the loop has no seam
const GATE = 60;

type Size = "s" | "m" | "n" | "l";
type Ink = "ink" | "mute" | "stop";
type Dots = Map<string, string[]>;

const FONT: Record<string, string[]> = {
  A: ["..#..", ".#.#.", "#...#", "#...#", "#####", "#...#", "#...#"],
  D: ["####.", "#...#", "#...#", "#...#", "#...#", "#...#", "####."],
  G: [".###.", "#...#", "#....", "#.###", "#...#", "#...#", ".###."],
  H: ["#...#", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  L: ["#....", "#....", "#....", "#....", "#....", "#....", "#####"],
  M: ["#...#", "##.##", "#.#.#", "#.#.#", "#...#", "#...#", "#...#"],
  N: ["#...#", "##..#", "#.#.#", "#.#.#", "#..##", "#...#", "#...#"],
  O: [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  V: ["#...#", "#...#", "#...#", ".#.#.", ".#.#.", "..#..", "..#.."],
  " ": ["...", "...", "...", "...", "...", "...", "..."],
};

/** A repeatable random number in [0, 1), so the banner only changes when this file does. */
function noise(a: number, b: number, c: number): number {
  let h = Math.imul(a + 1, 374761393) ^ Math.imul(b + 1, 668265263) ^ Math.imul(c + 1, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 2 ** 32;
}

function add(dots: Dots, x: number, y: number, ink: Ink, size: Size): void {
  if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return;
  const key = `${ink} ${size}`;
  dots.set(key, [...(dots.get(key) ?? []), `M${x} ${y}h0`]);
}

const name = (() => {
  const cells: [number, number][] = [];
  let x = 0;
  for (const letter of "OM DANDAGVHAL") {
    const glyph = FONT[letter]!;
    glyph.forEach((row, y) => [...row].forEach((on, dx) => on === "#" && cells.push([x + dx, y])));
    x += glyph[0]!.length + 1;
  }
  const left = Math.floor((COLS - (x - 1)) / 2);
  return cells.map(([cx, cy]): [number, number] => [left + cx, 3 + cy]);
})();

/** The dots that never move. */
function still(): Dots {
  const dots: Dots = new Map();
  for (const [x, y] of name) add(dots, x, y, "ink", "n");
  return dots;
}

function frame(f: number): Dots {
  const dots: Dots = new Map();

  // A band of light crosses the name once per loop.
  const band = (f / FRAMES) * (COLS + 40) - 20;
  for (const [x, y] of name) {
    if (Math.abs(x + y * 0.8 - band) < 3) add(dots, x, y, "ink", "l");
  }

  // The gate, with a check running up and down it.
  const last = LANE_TOP + (LANES - 1) * LANE_GAP;
  const height = last - LANE_TOP + 2;
  const scan = LANE_TOP - 1 + height * (0.5 - 0.5 * Math.cos((f / FRAMES) * 4 * Math.PI));
  for (let y = LANE_TOP - 1; y <= last + 1; y++) {
    add(dots, GATE, y, "ink", Math.abs(y - scan) < 1.5 ? "l" : "m");
  }

  for (let lane = 0; lane < LANES; lane++) {
    const y = LANE_TOP + lane * LANE_GAP;
    for (let slot = 0; slot < SLOTS; slot++) {
      if (noise(lane, slot, 1) < 0.16) continue; // not every slot has an action
      const bad = noise(lane, slot, 2) < 0.14;
      const start = slot * SLOT + (lane % 2) * (SLOT / 2);
      for (let x = ((start + f) % FRAMES) - FRAMES; x < COLS; x += FRAMES) {
        if (x < GATE - 1) {
          // Out of line on the left, settling into its lane as it nears the gate.
          const mess = Math.min(1, Math.max(0, (GATE - 6 - x) / 40));
          const dy = Math.round((noise(lane, slot, 3) - 0.5) * 13 * mess);
          const dx = Math.round((noise(lane, slot, 4) - 0.5) * 6 * mess);
          const at = Math.min(ROWS - 3, Math.max(LANE_TOP - 2, y + dy));
          const size = x < 4 ? "s" : noise(lane, slot, 5) < 0.35 ? "s" : "m";
          add(dots, x + dx, at, bad ? "stop" : "mute", bad ? "m" : size);
        } else if (bad) {
          // Turned back, and gone within a few frames.
          const age = x - (GATE - 1);
          if (age < 9) add(dots, GATE - 1 - Math.floor(age / 2), y, "stop", age < 3 ? "l" : age < 6 ? "m" : "s");
        } else if (x > GATE) {
          add(dots, x, y, "ink", x > COLS - 5 ? "s" : "m");
        }
      }
    }
  }
  return dots;
}

const paths = (dots: Dots) =>
  [...dots].map(([key, ds]) => `<path class="${key}" d="${ds.join("")}"/>`).join("");

function svg(colors: Record<Ink, string>): string {
  const seconds = FRAMES / FPS;
  const share = (100 / FRAMES).toFixed(4);
  const frames = Array.from({ length: FRAMES }, (_, f) => {
    const delay = ((f - FRAMES) / FPS).toFixed(4);
    return `<g class="f" style="animation-delay:${delay}s">${paths(frame(f))}</g>`;
  });
  const width = COLS * CELL;
  const height = ROWS * CELL;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Om Dandagvhal. Dots flow in from the left out of line, a gate stops the bad ones, and the rest leave in order.">
<style>
path{fill:none;stroke-linecap:round}
.ink{stroke:${colors.ink}}.mute{stroke:${colors.mute}}.stop{stroke:${colors.stop}}
.s{stroke-width:.24}.m{stroke-width:.5}.n{stroke-width:.66}.l{stroke-width:.92}
.f{visibility:hidden;animation:f ${seconds.toFixed(4)}s step-end infinite}
@keyframes f{0%{visibility:visible}${share}%{visibility:hidden}}
@media (prefers-reduced-motion:reduce){.f{animation:none}.f:first-of-type{visibility:visible}}
</style>
<g transform="translate(${CELL / 2} ${CELL / 2}) scale(${CELL})"><g>${paths(still())}</g><g>${frames.join("\n")}</g></g>
</svg>
`;
}

const themes: Record<string, Record<Ink, string>> = {
  light: { ink: "#1f2a3a", mute: "#8a94a3", stop: "#c2410c" },
  dark: { ink: "#e6e3dc", mute: "#76808e", stop: "#f0764a" },
};
for (const [theme, colors] of Object.entries(themes)) {
  writeFileSync(new URL(`banner-${theme}.svg`, import.meta.url), svg(colors));
}
