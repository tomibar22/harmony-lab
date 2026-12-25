/** What the tool may reach for: chords by complexity, in the home key and in
 *  the keys next door. The labels are the app's own; `parseChord` reads them. */

import { ChordSpec, bassTone, chroma, mod12, parseChord } from "../../engine/chords";
import { Key, Mode, keyOf } from "../../workbook/pitch";

export type Level = 1 | 2 | 3 | 4 | 5;

export type Family = "primary" | "diatonic" | "seventh" | "sixfour" | "applied" | "mixture" | "chromatic" | "mediant";

export type Opt = {
  id: string;
  /** index in the list of keys; 0 is home */
  key: number;
  spec: ChordSpec;
  family: Family;
  mode: Mode;
  /** same pitch classes over the same bass */
  sound: string;
  pcs: number;
  bassPc: number;
  /** a V-IV6-V6 passing chord: it has to return to the dominant */
  passing?: boolean;
  /** only as the last chord of a phrase in minor */
  picardy?: boolean;
};

export type LocalKey = { key: Key; /** half steps above home */ shift: number };

const words = (t: string) => t.trim().split(/\s+/);
const SEV = ["7", "65", "43", "42"];

/** first level at which each chord appears, family by family */
type Shelf = [Level, Family, string][];

const MAJOR: Shelf = [
  [1, "primary", "I I6 IV V V6"],
  [2, "diatonic", "ii ii6 vi IV6 vii°6"],
  [2, "seventh", "V7 V65 V43 V42 ii7 ii65"],
  [2, "sixfour", "Cad64 I64 IV64 V64"],
  [3, "diatonic", "iii iii6 vi6"],
  [3, "seventh", "ii43 ii42 IV7 IV65 vi7 vi65 iii7 I42 viiø7 viiø65 viiø43"],
  [4, "mixture", "i i6 iv iv6 iiø65 iiø43 vii°7 vii°65 vii°43 vii°42 ♭VI ♭VII"],
  [4, "chromatic", "♭II6 It6 Ger65 Fr43"],
  [5, "chromatic", "♭II CT°7"],
  [5, "mediant", "♭III III♯ VI♯"],
];

const MINOR: Shelf = [
  [1, "primary", "i i6 iv V V6"],
  [2, "diatonic", "ii°6 VI iv6 vii°6 III"],
  [2, "seventh", "V7 V65 V43 V42 iiø7 iiø65"],
  [2, "sixfour", "Cad64 i64 iv64 V64"],
  [3, "diatonic", "III6 VII VII6 v v6 VI6 IV IV6 ii6"],
  [3, "seventh", "iiø43 iiø42 iv7 iv65 VI7 i42 i7 vii°7 vii°65 vii°43 vii°42"],
  [4, "chromatic", "♭II6 It6 Ger65 Fr43"],
  [5, "chromatic", "♭II"],
];

const TARGETS: Record<Mode, string[]> = { major: ["ii", "iii", "IV", "V", "vi"], minor: ["III", "iv", "V", "VI", "VII"] };

function appliedOf(mode: Mode): string[] {
  return TARGETS[mode].flatMap((t) => {
    const major = t === t.toUpperCase();
    // the plain triad on I (or III) is no dominant yet: it needs its seventh
    const silent = (mode === "major" && t === "IV") || (mode === "minor" && (t === "VI" || t === "III"));
    const triads = silent ? [] : ["", "6"];
    return [
      ...[...triads, ...SEV].map((f) => `V${f}/${t}`),
      ...["6"].map((f) => `vii°${f}/${t}`),
      ...["7", "65", "43"].map((f) => `vii°${f}/${t}`),
      ...(major ? ["7", "65"].map((f) => `viiø${f}/${t}`) : []),
    ];
  });
}

const soundOf = (s: ChordSpec) => [chroma(bassTone(s)), ...[...new Set(s.tones.map(chroma))].sort((x, y) => x - y)].join();

export const LEVEL_FAMILIES: Record<Level, Family[]> = {
  1: ["primary"],
  2: ["primary", "diatonic", "seventh", "sixfour"],
  3: ["primary", "diatonic", "seventh", "sixfour", "applied"],
  4: ["primary", "diatonic", "seventh", "sixfour", "applied", "mixture", "chromatic"],
  5: ["primary", "diatonic", "seventh", "sixfour", "applied", "mixture", "chromatic", "mediant"],
};

const cache = new Map<string, Opt[]>();

/** Every chord allowed in one key. `k` 0 is home; elsewhere no mixture, no
 *  chords from two rooms away. */
export function vocabulary(key: Key, k: number, level: Level, families: ReadonlySet<Family>): Opt[] {
  const id = [key.vex, k, level, [...families].sort()].join("|");
  const hit = cache.get(id);
  if (hit) return hit;
  const shelf = key.mode === "major" ? MAJOR : MINOR;
  const rows = shelf.filter(([l, f]) => l <= level && families.has(f) && (k === 0 || l <= 3));
  const labels: [Family, string][] = rows.flatMap(([, f, t]) => words(t).map((x): [Family, string] => [f, x]));
  if (level >= 3 && families.has("applied")) {
    // away from home its own dominant of the dominant is colour enough
    const list = appliedOf(key.mode).filter((x) => k === 0 || x.endsWith("/V"));
    labels.push(...list.map((x): [Family, string] => ["applied", x]));
  }
  const out: Opt[] = labels.map(([family, label]) => {
    const spec = parseChord(label, key);
    return {
      id: label,
      key: k,
      spec,
      family,
      mode: key.mode,
      sound: soundOf(spec),
      pcs: spec.tones.reduce((m, t) => m | (1 << chroma(t)), 0),
      bassPc: chroma(bassTone(spec)),
    };
  });
  const pass = out.find((o) => o.id === (key.mode === "major" ? "IV6" : "iv6"));
  if (pass) out.push({ ...pass, passing: true });
  if (key.mode === "minor" && level >= 2) {
    const spec = parseChord("I", key);
    out.push({
      id: "I", key: k, spec, family: "mixture", mode: "minor", sound: soundOf(spec),
      pcs: spec.tones.reduce((m, t) => m | (1 << chroma(t)), 0), bassPc: chroma(bassTone(spec)), picardy: true,
    });
  }
  cache.set(id, out);
  return out;
}

/** Home, and the keys one step around it. */
export function keysAround(home: Key): LocalKey[] {
  const n = home.sharps;
  const near: [number, Mode][] =
    home.mode === "major"
      ? [[n + 1, "major"], [n, "minor"], [n - 1, "major"], [n - 1, "minor"], [n + 1, "minor"]]
      : [[n, "major"], [n + 1, "minor"], [n - 1, "minor"], [n - 1, "major"], [n + 1, "major"]];
  const pc = (k: Key) => chroma({ ...k.tonic, octave: 4 });
  return [
    { key: home, shift: 0 },
    ...near
      .filter(([s]) => Math.abs(s) <= 7)
      .map(([s, m]) => ({ key: keyOf(s, m), shift: mod12(pc(keyOf(s, m)) - pc(home)) })),
  ];
}
