/** All twenty-four keys as regions around one home.
 *
 *  Upwards the keys rise by fifths. To the sides major and minor take turns: a step is
 *  either to the relative key or to the one with the same tonic. What lies near on the
 *  map shares much with the home. */

import { mod12 } from "../../engine/chords";
import { Key, Mode, SpelledPitch, keyOf, spellScale } from "../../workbook/pitch";

export type Region = {
  id: string;
  /** semitones above the home tonic */
  up: number;
  mode: Mode;
  x: number;
  y: number;
  key: Key;
  /** the degree it stands on, seen from home: "♭VI", "iii" */
  roman: string;
  /** 0 home, 1 a neighbour, 2 a neighbour of the other mode, 3 far */
  ring: 0 | 1 | 2 | 3;
};

const ROMAN: Record<Mode, string[]> = {
  major: ["I", "♭II", "II", "♭III", "III", "IV", "♯IV", "V", "♭VI", "VI", "♭VII", "VII"],
  minor: ["I", "♭II", "II", "III", "♯III", "IV", "♯IV", "V", "VI", "♯VI", "VII", "♯VII"],
};
const other = (m: Mode): Mode => (m === "major" ? "minor" : "major");
const pcOf = (k: Pick<Key, "sharps" | "mode">) => mod12((k.mode === "major" ? 0 : 9) + k.sharps * 7);

const ORDER = ["I", "II", "III", "IV", "V", "VI", "VII"];
/** The key on a degree of home, spelled as that degree is: ♭VI of E♭ is C♭. Where that would
 *  take more than seven signs, the plainer of its two names. */
function keyOn(home: Key, up: number, mode: Mode): Key {
  const all = Array.from({ length: 15 }, (_, i) => i - 7).filter((s) => pcOf({ sharps: s, mode }) === mod12(pcOf(home) + up));
  const letter = (home.tonic.letter + ORDER.indexOf(ROMAN[home.mode][up].replace(/[♭♯]/, ""))) % 7;
  const plain = [...all].sort((a, b) => Math.abs(a) - Math.abs(b) || Math.abs(a - home.sharps) - Math.abs(b - home.sharps))[0];
  return keyOf(all.find((s) => keyOf(s, mode).tonic.letter === letter) ?? plain, mode);
}
/** Difference on the circle of fifths: how many signs change. */
const apart = (a: Key, b: Key) => {
  const d = mod12(a.sharps - b.sharps);
  return Math.min(d, 12 - d);
};

export function regionsOf(home: Key): Region[] {
  const best = new Map<string, Region>();
  for (let y = 3; y >= -3; y--)
    for (let x = -3; x <= 3; x++) {
      const mode = x % 2 === 0 ? home.mode : other(home.mode);
      const up = mod12(7 * y + 3 * Math.floor((home.mode === "major" ? x : x + 1) / 2));
      const id = `${up}${mode === "major" ? "M" : "m"}`;
      const far = Math.abs(x) + Math.abs(y) + (Math.abs(y) > 2 ? 0.5 : 0) + (Math.abs(x) > 2 ? 0.2 : 0);
      const had = best.get(id);
      if (had && Math.abs(had.x) + Math.abs(had.y) + (Math.abs(had.y) > 2 ? 0.5 : 0) + (Math.abs(had.x) > 2 ? 0.2 : 0) <= far) continue;
      const key = up === 0 && mode === home.mode ? home : keyOn(home, up, mode);
      const roman = ROMAN[home.mode][up];
      best.set(id, { id, up, mode, x, y, key, roman: mode === "minor" ? roman.replace(/[IV]+/, (r) => r.toLowerCase()) : roman, ring: 3 });
    }
  const twin = keyOn(home, 0, other(home.mode));
  for (const r of best.values()) {
    const parallel = keyOn(home, r.up, other(r.mode));
    r.ring = r.up === 0 && r.mode === home.mode ? 0 : apart(r.key, home) <= 1 ? 1 : (r.up === 0 || apart(r.key, twin) <= 1 || apart(parallel, home) <= 1) ? 2 : 3;
  }
  return [...best.values()];
}

/** How many of the seven tones two keys have in common. */
export function sharedTones(a: Key, b: Key): SpelledPitch[] {
  const [s, t] = [a, b].map((k) => spellScale({ ...k.tonic, octave: 4 }, k.mode, "natural").slice(0, 7));
  const pc = (p: SpelledPitch) => mod12([0, 2, 4, 5, 7, 9, 11][p.letter] + p.alter);
  return s.filter((p) => t.some((q) => pc(q) === pc(p)));
}
