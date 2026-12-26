/** The harmony of jazz under a motif: the twelve bars of the blues, in which the motif
 *  may move with the roots, and the chords that live inside each of the jazz scales. */

import { pile, simple } from "../../jazz/engine/voicings";
import { isMinor, readSymbol, showSymbol } from "../../twentieth/engine/symbols";
import { midiOf } from "../../workbook/pitch";
import { Home, ScaleId, moveHome } from "./motif";
import type { Chord, Class, Role } from "./plan";

const mod12 = (n: number) => ((n % 12) + 12) % 12;
const LETTERS = "CDEFGAB";
/** a root by its distance from home: semitones and letters */
const ROOTS: Record<string, [number, number]> = { "1": [0, 0], "2": [2, 1], b3: [3, 2], "4": [5, 3], "#4": [6, 3], b5: [6, 4], "5": [7, 4], b6: [8, 5], "6": [9, 5], "7": [11, 6] };

const classAt = (home: Home, root: string): Class => {
  const [semis, step] = ROOTS[root];
  const t = midiOf({ ...home.tonic, octave: 4 });
  const n = home.tonic.letter + step;
  const p = { letter: n % 7, alter: 0, octave: 4 + Math.floor(n / 7) };
  const { letter, alter } = simple({ ...p, alter: t + semis - midiOf(p) });
  return { letter, alter };
};
const nameOf = (c: Class) => `${LETTERS[c.letter]}${c.alter > 0 ? "#" : c.alter < 0 ? "b" : ""}`;

/** "5:7b9" is the dominant with a flat nine. The colours sound at home over it. */
function chordOf(home: Home, text: string): Chord {
  const [root, sort] = text.split(":");
  const symbol = nameOf(classAt(home, root)) + sort;
  const s = readSymbol(symbol);
  const fourth = sort === "m6" ? "6" : "7";
  const tones = pile(symbol, `1 3 ${sort === "maj7#5" ? "♯5" : "5"} ${fourth}`, 60).map(({ letter, alter }) => ({ letter, alter }));
  const r = mod12(midiOf(s.root));
  // blue notes belong to every dominant of the blues
  const mild = isMinor(s) ? [2, 5, 9] : sort === "maj7#5" ? [2, 9] : sort === "dim7" ? [2, 5] : ["7b9", "13b9"].includes(sort) ? [1, 3, 6, 9] : sort === "7b13" ? [2, 8] : sort === "7#11" ? [2, 6, 9] : [2, 3, 9];
  return { label: showSymbol(symbol), symbol, tones, bass: 0, mild: mild.map((x) => mod12(r + x)) };
}

/* ---------------- twelve bars ---------------- */

const DARK: ScaleId[] = ["minor", "dorian", "phrygian", "melodic"];
const BRIGHT_FORMS = [
  "1 1 1 1 4 4 1 1 5 5 1 1",
  "1 4 1 1 4 4 1 1 5 4 1 1",
  "1 4 1 1 4 #4 1 6 2 5 1 1",
  "1 1 1 1 4 4 1 6 2 5 1 1",
];
const DARK_FORMS = ["1 1 1 1 4 4 1 1 5 5 1 1", "1 1 1 1 4 4 1 1 b6 5 1 1", "1 4 1 1 4 4 1 1 2 5 1 1"];
/** what stands on each root of a blues, for each kind of scale */
const sortIn = (scale: ScaleId, root: string): string => {
  if (DARK.includes(scale)) {
    const melodic = scale === "melodic";
    return { "1": melodic ? "m6" : "m7", "4": melodic ? "7#11" : scale === "dorian" ? "7" : "m7", "5": melodic ? "7b13" : "7b9", b6: "7", "2": "m7b5" }[root]!;
  }
  if (root === "#4") return "dim7";
  if (root === "2") return "m7";
  return scale === "diminished" ? "7b9" : root === "6" ? "7b9" : "7";
};

/** `follow`: over every new root the motif is heard from that root; otherwise it stays where it is. */
export function bluesOf(home: Home, follow: boolean, roll: () => number): Chord[] {
  const dark = DARK.includes(home.scale);
  // the chord on b6 is not made of the melodic scale
  const forms = dark ? DARK_FORMS.filter((f) => home.scale !== "melodic" || !f.includes("b6")) : BRIGHT_FORMS;
  const roots = forms[Math.floor(roll() * forms.length)].split(" ");
  const frame = (root: string): Home | undefined => {
    if (!follow || home.scale === "chromatic" || root === "1" || root === "#4") return undefined;
    // over the fifth a minor melody stays at home, and only its seventh is raised; the melodic scale holds all three chords as it is
    if (dark) return root === "4" && home.scale !== "melodic" ? moveHome(home, classAt(home, "4")) : undefined;
    // two and five are one place
    return moveHome(home, classAt(home, root === "2" ? "5" : root));
  };
  return roots.map((r) => { const f = frame(r); return { ...chordOf(home, `${r}:${sortIn(home.scale, r)}`), ...(f && { frame: f }) }; });
}

/* ---------------- other lengths ---------------- */

type Entry = { to: Record<string, number>; in?: Partial<Record<Role, number>> };
/** Chords that a scale can carry, and where each of them likes to go. */
const TABLES: Partial<Record<ScaleId, { one: string; all: Record<string, Entry>; peaks: Record<string, number>; last: Record<string, number> }>> = {
  blues: {
    one: "1:7",
    all: {
      "1:7": { to: { "4:7": 3, "5:7#9": 2, "6:7b9": 1.5, "2:m7": 1, "1:7": 1 } },
      "4:7": { to: { "1:7": 3, "5:7#9": 1.5, "#4:dim7": 2, "4:7": 0.5 } },
      "#4:dim7": { to: { "1:7": 4 }, in: { open: 2 } },
      "6:7b9": { to: { "2:m7": 4 }, in: { open: 1.5 } },
      "2:m7": { to: { "5:7#9": 4 } },
      "5:7#9": { to: { "1:7": 4, "4:7": 1.5 } },
    },
    peaks: { "4:7": 0, "2:m7": 0.4, "5:7#9": 0.4, "1:7": 1 },
    last: { "5:7#9": 0, "4:7": 0.8 },
  },
  melodic: {
    one: "1:m6",
    all: {
      "1:m6": { to: { "4:7#11": 3, "5:7b13": 2, "6:m7b5": 2, "b3:maj7#5": 1.5, "1:m6": 1 } },
      "b3:maj7#5": { to: { "6:m7b5": 2, "4:7#11": 3 }, in: { open: 1 } },
      "4:7#11": { to: { "5:7b13": 2, "1:m6": 2, "7:7alt": 1.5 } },
      "5:7b13": { to: { "1:m6": 4, "6:m7b5": 1 } },
      "6:m7b5": { to: { "4:7#11": 2, "5:7b13": 2, "7:7alt": 1 } },
      "7:7alt": { to: { "1:m6": 3, "b3:maj7#5": 1.5 }, in: { open: 1 } },
    },
    peaks: { "4:7#11": 0, "b3:maj7#5": 0.3, "6:m7b5": 0.4, "5:7b13": 0.8 },
    last: { "5:7b13": 0, "7:7alt": 0.6 },
  },
  // four dominants a minor third apart, all of them from one scale
  diminished: {
    one: "1:7b9",
    all: Object.fromEntries(["1:7b9", "b3:7b9", "b5:7b9", "6:7b9"].map((a, _, all) => [a, { to: Object.fromEntries(all.map((b) => [b, a === b ? 0.6 : 2])) }])),
    peaks: { "b5:7b9": 0, "b3:7b9": 0.8, "6:7b9": 0.8 },
    last: { "b3:7b9": 0, "6:7b9": 0, "b5:7b9": 0.6 },
  },
};

export function inScale(home: Home, climax: number, last: number) {
  const t = TABLES[home.scale]!;
  return {
    options: Object.keys(t.all).map((id) => ({ id, chord: chordOf(home, id) })),
    here: (id: string, bar: number, role: Role) => (bar === 0 || bar === last ? (id === t.one ? 0 : 99) : bar === climax ? t.peaks[id] ?? 99 : (bar === last - 1 ? t.last[id] ?? 99 : 0) + (t.all[id].in?.[role] ?? 0) + (id === t.one ? 0.4 : 0)),
    move: (a: string, b: string) => { const w = t.all[a].to[b]; return w ? 1.6 - 0.5 * w : 99; },
  };
}

/** The symbol that a player would read for a chord of the other languages. */
export function symbolOf(c: Chord): string {
  if (c.symbol) return c.symbol;
  const pcs = c.tones.map((x) => mod12(midiOf({ ...x, octave: 4 }) - midiOf({ ...c.tones[0], octave: 4 })));
  const has = (x: number) => pcs.includes(x);
  const root = simple({ ...c.tones[0], octave: 4 });
  const sort = has(3) && has(4) ? "7#9" : has(10) ? (has(4) ? "7" : has(6) ? "m7b5" : "m7") : has(4) ? "6" : has(6) ? "m7b5" : "m7";
  return nameOf(root) + sort;
}
