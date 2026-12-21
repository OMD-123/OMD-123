// Draws the cartoon above the agent tools in the README.
//
//   npx tsx banner/agent.ts
//
// A robot uses a web page. It fills in two fields, tries a dangerous button and is refused, then
// presses the safe one. Each step is written to the log on the right.

import { Dots, film, type Ink, type Size } from "./dots.ts";

const COLS = 160;
const ROWS = 42;
const FRAMES = 168;
const FPS = 12;

// When each step of the story happens, in frames.
const TYPE_1 = 12;
const TYPE_2 = 42;
const TO_DANGER = 70;
const REFUSED = 84;
const TO_SAFE = 100;
const PRESSED = 112;
const DONE = 118;
const RESET = 160;
const FIELD = 24; // characters typed in each field, one per frame

const PAGE = { x: 44, y: 3, w: 68, h: 36 };
const DANGER = { x: 52, y: 28, w: 22, h: 7 };
const SAFE = { x: 82, y: 28, w: 22, h: 7 };
const LOG = { x: 123, y: 7 };

const CURSOR = ["#.....", "##....", "###...", "####..", "#####.", "###...", "#..#..", "...#.."];
const TICK = [".....#", "....#.", "#..#..", ".##..."];
const CROSS = ["#..#", ".##.", ".##.", "#..#"];
const BIG_TICK = [
  "................##",
  "...............###",
  "..............###.",
  ".............###..",
  "............###...",
  "##.........###....",
  "###.......###.....",
  ".###.....###......",
  "..###...###.......",
  "...###.###........",
  "....#####.........",
  ".....###..........",
];

type Point = [x: number, y: number];

const newDots = () => new Dots(COLS, ROWS);

function sprite(dots: Dots, rows: string[], x: number, y: number, ink: Ink, size: Size): void {
  rows.forEach((row, dy) => [...row].forEach((on, dx) => on === "#" && dots.add(x + dx, y + dy, ink, size)));
}

function line(dots: Dots, [x1, y1]: Point, [x2, y2]: Point, ink: Ink, size: Size): void {
  const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1), 1);
  for (let i = 0; i <= steps; i++) {
    dots.add(Math.round(x1 + ((x2 - x1) * i) / steps), Math.round(y1 + ((y2 - y1) * i) / steps), ink, size);
  }
}

/** A box with its corners left out, so it looks rounded. */
function box(dots: Dots, x: number, y: number, w: number, h: number, ink: Ink, size: Size): void {
  line(dots, [x + 1, y], [x + w - 2, y], ink, size);
  line(dots, [x + 1, y + h - 1], [x + w - 2, y + h - 1], ink, size);
  line(dots, [x, y + 1], [x, y + h - 2], ink, size);
  line(dots, [x + w - 1, y + 1], [x + w - 1, y + h - 2], ink, size);
}

function fill(dots: Dots, x: number, y: number, w: number, h: number, ink: Ink, size: Size): void {
  for (let row = y; row < y + h; row++) line(dots, [x, row], [x + w - 1, row], ink, size);
}

/** From 0 to 1 as `f` goes from `from` to `to`, starting and ending gently. */
function ease(f: number, from: number, to: number): number {
  const t = Math.min(1, Math.max(0, (f - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

const between = (f: number, from: number, to: number) => f >= from && f < to;

function robot(dots: Dots, f: number): void {
  const happy = between(f, DONE, RESET);
  const shocked = between(f, REFUSED, TO_SAFE);
  const typing = between(f, TYPE_1, TYPE_1 + FIELD) || between(f, TYPE_2, TYPE_2 + FIELD);
  const pointing = between(f, TO_DANGER, REFUSED) || between(f, TO_SAFE, DONE);
  const hop = happy ? Math.round(Math.abs(Math.sin(((f - DONE) / 7) * Math.PI)) * 3) : 0;
  const shake = shocked && f < REFUSED + 8 ? (f % 2 ? 1 : -1) : 0;
  const [x, y] = [9 + shake, 8 - hop];

  // Antenna: it lights up while the robot works.
  line(dots, [x + 10, y - 3], [x + 10, y - 1], "ink", "m");
  dots.add(x + 10, y - 4, typing || pointing ? (f % 6 < 3 ? "hot" : "mute") : "mute", "l");

  // Head
  box(dots, x, y, 21, 12, "ink", "l");
  fill(dots, x + 1, y + 1, 19, 10, "mute", "t");
  const blink = f % 40 === 5 || f % 40 === 6;
  const look = typing || pointing ? 1 : 0;
  for (const eye of [x + 4, x + 13]) {
    if (happy) {
      sprite(dots, [".##.", "#..#"], eye, y + 4, "ink", "l");
    } else if (blink) {
      line(dots, [eye, y + 5], [eye + 3, y + 5], "ink", "l");
    } else {
      fill(dots, eye + look, y + 3, 3, shocked ? 4 : 3, shocked ? "hot" : "ink", "l");
    }
  }
  if (happy) sprite(dots, ["#......#", ".######."], x + 6, y + 8, "ink", "m");
  else if (shocked) box(dots, x + 8, y + 8, 5, 3, "hot", "m");
  else line(dots, [x + 7, y + 9], [x + 13, y + 9], "ink", "m");

  // Body, with a light that runs across its chest
  line(dots, [x + 9, y + 12], [x + 11, y + 12], "ink", "l");
  box(dots, x + 3, y + 13, 15, 11, "ink", "l");
  for (let i = 0; i < 4; i++) dots.add(x + 6 + i * 3, y + 17, Math.floor(f / 4) % 4 === i ? "hot" : "mute", "l");

  // Arms: down, on the keys, pointing, or up
  const left: Point = [x + 2, y + 15];
  const right: Point = [x + 18, y + 15];
  if (happy) {
    line(dots, left, [x - 3, y + 8], "ink", "l");
    line(dots, right, [x + 23, y + 8], "ink", "l");
  } else {
    line(dots, left, [x - 1, y + 21], "ink", "l");
    if (typing) line(dots, right, [x + 26, y + 17 + (f % 4 < 2 ? 0 : 2)], "ink", "l");
    else if (pointing) line(dots, right, [x + 27, y + 14], "ink", "l");
    else line(dots, right, [x + 21, y + 21], "ink", "l");
  }

  // Legs, which stretch when it hops, then the ground
  for (const leg of [x + 6, x + 13]) {
    line(dots, [leg, y + 24], [leg, y + 28], "ink", "l");
    line(dots, [leg - 1, y + 29], [leg + 2, y + 29], "ink", "l");
  }
  line(dots, [6, 39], [34, 39], "mute", "s");
}

function page(dots: Dots, f: number): void {
  const typed = (from: number) => (f >= RESET ? 0 : Math.min(FIELD, Math.max(0, f - from)));
  if (between(f, DONE, RESET)) {
    // The page is replaced by a big tick, drawn from left to right.
    const shown = (f - DONE) * 2;
    sprite(dots, BIG_TICK.map((row) => [...row].map((c, i) => (i <= shown ? c : ".")).join("")), 69, 16, "ink", "l");
    return;
  }

  const fields: [y: number, from: number][] = [[12, TYPE_1], [20, TYPE_2]];
  for (const [y, from] of fields) {
    const active = between(f, from - 3, from + FIELD + 3);
    box(dots, 52, y, 52, 6, active ? "ink" : "mute", active ? "m" : "s");
    const n = typed(from);
    for (let i = 0; i < n; i++) {
      // Words of different lengths, like real typing
      if (i % 7 !== 5) fill(dots, 55 + i * 2, y + 2, 1, 2, "ink", "m");
    }
    if (active && f % 6 < 4) line(dots, [55 + n * 2, y + 1], [55 + n * 2, y + 4], "hot", "m");
  }

  // The dangerous button is refused; the safe one fills in when it is pressed.
  const refused = between(f, REFUSED, TO_SAFE + 4);
  const jolt = refused && f < REFUSED + 8 ? (f % 2 ? 1 : -1) : 0;
  box(dots, DANGER.x + jolt, DANGER.y, DANGER.w, DANGER.h, "hot", refused ? "l" : "m");
  if (refused) sprite(dots, CROSS, DANGER.x + 9 + jolt, DANGER.y + 2, "hot", "l");
  else line(dots, [DANGER.x + 5, DANGER.y + 3], [DANGER.x + 16, DANGER.y + 3], "hot", "m");

  const pressed = between(f, PRESSED, DONE);
  box(dots, SAFE.x, SAFE.y, SAFE.w, SAFE.h, "ink", pressed ? "l" : "m");
  if (pressed) fill(dots, SAFE.x + 1, SAFE.y + 1, SAFE.w - 2, SAFE.h - 2, "ink", "l");
  else line(dots, [SAFE.x + 5, SAFE.y + 3], [SAFE.x + 16, SAFE.y + 3], "ink", "m");

  // The pointer goes to one button, then the other.
  if (between(f, TO_DANGER, DONE)) {
    const a = ease(f, TO_DANGER, REFUSED - 2);
    const b = ease(f, TO_SAFE, PRESSED - 2);
    const x = 100 + (DANGER.x + 14 - 100) * a + (SAFE.x - DANGER.x) * b;
    const y = 22 + (DANGER.y + 4 - 22) * a - Math.sin(b * Math.PI) * 4;
    sprite(dots, CURSOR, Math.round(x), Math.round(y), pressed ? "hot" : "ink", "l");
  }
}

function log(dots: Dots, f: number): void {
  const steps: [at: number, ok: boolean, length: number][] = [
    [TYPE_1 + FIELD + 1, true, 20],
    [TYPE_2 + FIELD + 1, true, 24],
    [REFUSED + 2, false, 16],
    [PRESSED + 2, true, 22],
  ];
  steps.forEach(([at, ok, length], i) => {
    const y = LOG.y + 4 + i * 7;
    if (f < at || f >= RESET + 4) {
      dots.add(LOG.x + 2, y + 2, "mute", "s");
      return;
    }
    sprite(dots, ok ? TICK : CROSS, LOG.x, y, ok ? "ink" : "hot", "l");
    const n = Math.min(length, (f - at + 1) * 3);
    line(dots, [LOG.x + 9, y + 1], [LOG.x + 8 + n, y + 1], ok ? "ink" : "hot", "m");
    line(dots, [LOG.x + 9, y + 3], [LOG.x + 8 + Math.ceil(n * 0.6), y + 3], "mute", "s");
  });
}

/** The browser window: its frame, three buttons and an address bar. */
function still(): Dots {
  const dots = newDots();
  box(dots, PAGE.x, PAGE.y, PAGE.w, PAGE.h, "ink", "m");
  line(dots, [PAGE.x + 1, PAGE.y + 5], [PAGE.x + PAGE.w - 2, PAGE.y + 5], "mute", "s");
  for (const i of [0, 1, 2]) dots.add(PAGE.x + 3 + i * 2, PAGE.y + 2, i === 0 ? "hot" : "mute", "l");
  line(dots, [PAGE.x + 12, PAGE.y + 2], [PAGE.x + 44, PAGE.y + 2], "mute", "s");
  return dots;
}

film({
  file: "agent",
  label:
    "A cartoon in dots. A robot fills in a web page. A dangerous button refuses it, so it presses the safe one, and each step is ticked off in a log.",
  cell: 6,
  fps: FPS,
  still: still(),
  frames: Array.from({ length: FRAMES }, (_, f) => {
    const dots = newDots();
    robot(dots, f);
    page(dots, f);
    log(dots, f);
    return dots;
  }),
});
