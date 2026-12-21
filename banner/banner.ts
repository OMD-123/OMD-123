// Draws the video at the top of the README: the Earth in dots, turning, with Nashik marked.
//
//   npx tsx banner/banner.ts
//
// Every frame is a set of dots on a character grid, in a few sizes (. • ●). The frames are shown
// in turn with CSS, so it plays on GitHub with no script, GIF or outside service.
//
// land.txt is a map of the land, one row per 2 degrees of latitude and one bit per 2 degrees of
// longitude. It was made from world-atlas, which is Natural Earth data (public domain).

import { readFileSync, writeFileSync } from "node:fs";
import { FONT } from "./font.ts";

const COLS = 160;
const ROWS = 66;
const CELL = 6;
const FRAMES = 120;
const FPS = 12;

const GLOBE = { x: 121, y: 33, r: 29 };
const TILT = 16;
const NASHIK: Place = [20, 73.8];
// Where the signals go: a spread of cities, so there is one in sight at every angle.
const CITIES: Place[] = [
  [51.5, -0.1], // London
  [37.8, -122.4], // San Francisco
  [35.7, 139.7], // Tokyo
  [-33.9, 151.2], // Sydney
  [-1.3, 36.8], // Nairobi
  [40.7, -74], // New York
  [52.5, 13.4], // Berlin
  [1.35, 103.8], // Singapore
];

type Place = [latitude: number, longitude: number];
type Vec = [x: number, y: number, z: number];
type Size = "t" | "s" | "m" | "l" | "n";
type Ink = "ink" | "mute" | "hot";

const rad = (degrees: number) => (degrees * Math.PI) / 180;
const deg = (radians: number) => (radians * 180) / Math.PI;

const land = readFileSync(new URL("land.txt", import.meta.url), "utf8")
  .trim()
  .split(/\s+/)
  .map((row) => [...row].flatMap((hex) => [8, 4, 2, 1].map((bit) => (parseInt(hex, 16) & bit) > 0)));

const isLand = (lat: number, lon: number) =>
  land[Math.min(89, Math.floor((90 - lat) / 2))]![Math.floor((((lon + 180) % 360) + 360) % 360 / 2)]!;

/** Dots by ink and size. Neighbours in a row are drawn as one dashed line, which keeps the file small. */
class Dots {
  readonly #cells = new Map<string, Set<number>>();

  add(x: number, y: number, ink: Ink, size: Size): void {
    if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return;
    const key = `${ink} ${size}`;
    if (!this.#cells.has(key)) this.#cells.set(key, new Set());
    this.#cells.get(key)!.add(y * COLS + x);
  }

  toString(): string {
    return [...this.#cells]
      .map(([key, cells]) => {
        let d = "";
        for (const cell of [...cells].sort((a, b) => a - b)) {
          if (cells.has(cell - 1) && cell % COLS > 0) continue;
          let n = 1;
          while (cells.has(cell + n) && (cell + n) % COLS > 0) n++;
          d += `M${cell % COLS} ${Math.floor(cell / COLS)}h${n - 1 || ""}.1`;
        }
        return `<path class="${key}" d="${d}"/>`;
      })
      .join("");
  }
}

const onSphere = ([lat, lon]: Place): Vec => [
  Math.cos(rad(lat)) * Math.sin(rad(lon)),
  Math.sin(rad(lat)),
  Math.cos(rad(lat)) * Math.cos(rad(lon)),
];

/** Turns the globe so that `lon` faces us, tipped to show a little more of the north. */
function turn([x, y, z]: Vec, lon: number): Vec {
  const [sl, cl] = [Math.sin(rad(lon)), Math.cos(rad(lon))];
  const [st, ct] = [Math.sin(rad(TILT)), Math.cos(rad(TILT))];
  const [x1, z1] = [x * cl - z * sl, x * sl + z * cl];
  return [x1, y * ct - z1 * st, y * st + z1 * ct];
}

/** The place seen at a point on the globe's face, or undefined off its edge. */
function placeAt(x: number, y: number, lon: number): Place | undefined {
  const zz = 1 - x * x - y * y;
  if (zz < 0) return undefined;
  const z = Math.sqrt(zz);
  const [st, ct] = [Math.sin(rad(TILT)), Math.cos(rad(TILT))];
  const [y1, z1] = [y * ct + z * st, z * ct - y * st];
  return [deg(Math.asin(Math.max(-1, Math.min(1, y1)))), deg(Math.atan2(x, z1)) + lon];
}

const toGrid = ([x, y]: Vec): [number, number] => [
  Math.round(GLOBE.x + x * GLOBE.r),
  Math.round(GLOBE.y - y * GLOBE.r),
];

/** A point on the way from Nashik to a city: along the ground, lifted in the middle. */
function flight(city: Place, t: number): Vec {
  const [a, b] = [onSphere(NASHIK), onSphere(city)];
  const angle = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
  const [wa, wb] = [Math.sin((1 - t) * angle) / Math.sin(angle), Math.sin(t * angle) / Math.sin(angle)];
  const lift = 1 + 0.12 * angle * Math.sin(Math.PI * t);
  return a.map((v, i) => (v * wa + b[i]! * wb) * lift) as Vec;
}

/** The name, and the sea, which looks the same however far the globe has turned. */
function still(): Dots {
  const dots = new Dots();
  ["OM", "DANDAGVHAL"].forEach((word, line) => {
    [...word].forEach((letter, i) => {
      FONT[letter]!.forEach((row, y) =>
        [...row].forEach((on, x) => on === "#" && dots.add(8 + i * 6 + x, 20 + line * 10 + y, "ink", "n")),
      );
    });
  });
  for (let y = -GLOBE.r; y <= GLOBE.r; y++) {
    for (let x = -GLOBE.r; x <= GLOBE.r; x++) {
      if (Math.hypot(x, y) <= GLOBE.r && (x + y) % 2 === 0) dots.add(GLOBE.x + x, GLOBE.y + y, "mute", "t");
    }
  }
  return dots;
}

function frame(f: number): Dots {
  const dots = new Dots();
  const u = f / FRAMES;
  // One full turn per loop, slower while Nashik faces us.
  const lon = NASHIK[1] - 6 - (360 * u - 42 * Math.sin(2 * Math.PI * u));

  for (let y = -GLOBE.r; y <= GLOBE.r; y++) {
    for (let x = -GLOBE.r; x <= GLOBE.r; x++) {
      const [nx, ny] = [x / GLOBE.r, -y / GLOBE.r];
      const place = placeAt(nx, ny, lon);
      if (!place || !isLand(...place)) continue;
      // Lit from the upper left, so the far side falls into shade.
      const light = -0.5 * nx + 0.45 * ny + 0.74 * Math.sqrt(1 - nx * nx - ny * ny);
      dots.add(GLOBE.x + x, GLOBE.y + y, "ink", light > 0.62 ? "l" : light > 0.25 ? "m" : "s");
    }
  }

  const inSight = ([x, y, z]: Vec) => z > 0 || Math.hypot(x, y) > 1;
  CITIES.forEach((city, i) => {
    const head = ((u * 3 + i / CITIES.length) % 1) * 1.6; // past 1 it has landed, and the tail follows
    for (let k = 0; k < 22; k++) {
      const t = head - k * 0.022;
      if (t < 0 || t > 1) continue;
      const at = turn(flight(city, t), lon);
      if (inSight(at)) dots.add(...toGrid(at), "hot", k < 2 ? "l" : k < 10 ? "m" : "s");
    }
  });

  const home = turn(onSphere(NASHIK), lon);
  if (home[2] > 0.05) {
    const [x, y] = toGrid(home);
    for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]] as const) dots.add(x + dx, y + dy, "hot", "l");
    const ring = 2 + ((f / 4) % 5); // a ripple, 6 times per loop
    for (let a = 0; a < 360; a += 30) {
      const [rx, ry] = [Math.cos(rad(a)) * ring, Math.sin(rad(a)) * ring];
      dots.add(Math.round(x + 0.5 + rx), Math.round(y + 0.5 + ry), "hot", ring < 4 ? "m" : "s");
    }
  }
  return dots;
}

function svg(colors: Record<Ink, string>): string {
  const [width, height] = [COLS * CELL, ROWS * CELL];
  const share = (100 / FRAMES).toFixed(4);
  const frames = Array.from(
    { length: FRAMES },
    (_, f) => `<g class="f" style="animation-delay:${((f - FRAMES) / FPS).toFixed(3)}s">${frame(f)}</g>`,
  );
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Om Dandagvhal, next to the Earth drawn in dots. It turns slowly, with Nashik marked and signals flying out from it to other cities.">
<style>
path{fill:none;stroke-linecap:round;stroke-dasharray:.01 .99}
.ink{stroke:${colors.ink}}.mute{stroke:${colors.mute}}.hot{stroke:${colors.hot}}
.t{stroke-width:.32}.s{stroke-width:.34}.m{stroke-width:.56}.l{stroke-width:.8}.n{stroke-width:.72}
text{font:14px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;fill:${colors.mute}}
.f{visibility:hidden;animation:f ${(FRAMES / FPS).toFixed(3)}s step-end infinite}
@keyframes f{0%{visibility:visible}${share}%{visibility:hidden}}
@media (prefers-reduced-motion:reduce){.f{animation:none}.f:first-of-type{visibility:visible}}
</style>
<g transform="translate(${CELL / 2} ${CELL / 2}) scale(${CELL})"><g>${still()}</g><g>${frames.join("\n")}</g></g>
<text x="48" y="262">backend and AI agent tooling</text>
<text x="48" y="284">Nashik, India</text>
</svg>
`;
}

const themes: Record<string, Record<Ink, string>> = {
  light: { ink: "#1f2a3a", mute: "#7d8794", hot: "#c2410c" },
  dark: { ink: "#e6e3dc", mute: "#7f8996", hot: "#f0764a" },
};
for (const [theme, colors] of Object.entries(themes)) {
  writeFileSync(new URL(`banner-${theme}.svg`, import.meta.url), svg(colors));
}
