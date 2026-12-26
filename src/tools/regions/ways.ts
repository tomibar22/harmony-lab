/** The ways from one key to another: a chord that has a name in both.
 *
 *  Every chord one may reach from the old tonic is compared with every chord that
 *  leads into the new one. Where they are the same keys of the piano there is a door.
 *  Each door is then written out as a short passage, and kept only if the hands can
 *  play it without a fault. */

import { ChordSpec, bassTone, chroma } from "../../engine/chords";
import { Key } from "../../workbook/pitch";
import { Hands, Step, faults, read, realize } from "../piano/engine";

export type Kind = "common" | "shade" | "applied" | "enharmonic";
export type Way = {
  /** the door: "vi" here is "ii" there */
  out: string;
  into: string;
  kind: Kind;
  /** the whole leg, from the old tonic to the new one */
  text: string;
};

/** What may follow the old tonic, and what brings it there. */
const OUT: Record<Key["mode"], [string, Kind, string?][]> = {
  major: [
    ["I", "common"], ["ii", "common"], ["ii6", "common"], ["iii", "common"], ["IV", "common"], ["V", "common"], ["vi", "common"], ["V7", "common"],
    ["iv", "shade"], ["♭VI", "shade"], ["♭II6", "shade", "IV"],
    ["V7/IV", "applied"], ["V7/V", "applied", "vi"], ["V7/vi", "applied"], ["V7/ii", "applied"],
    ["vii°7", "enharmonic", "IV"], ["Ger65", "enharmonic", "IV6"], ["vii°7/V", "enharmonic", "ii6"],
  ],
  minor: [
    ["i", "common"], ["iv", "common"], ["III", "common", "VI"], ["VI", "common"], ["V", "common"], ["VII", "common"], ["ii°6", "common"], ["V7", "common"],
    ["♭II6", "shade"], ["IV", "shade"],
    ["V7/iv", "applied"], ["V7/III", "applied"], ["V7/VI", "applied"],
    ["vii°7", "enharmonic"], ["Ger65", "enharmonic", "iv6"], ["vii°7/V", "enharmonic", "VI"],
  ],
};
/** What leads into the new tonic, and how it goes on from there. The plainest ends come first. */
const INTO: Record<Key["mode"], [string, Kind, string[]][]> = {
  major: [
    ["ii", "common", ["V7 I", "Cad64 V7 I"]], ["ii6", "common", ["V7 I", "Cad64 V7 I"]], ["IV", "common", ["V7 I", "Cad64 V7 I"]], ["vi", "common", ["ii6 V7 I", "IV V7 I"]],
    ["iii", "common", ["vi ii6 V7 I", "IV V7 I"]], ["V", "common", ["I ii6 V7 I", "V7 I"]], ["I", "common", ["ii6 V7 I", "IV V7 I"]], ["V7", "common", ["I ii6 V7 I", "I IV V7 I"]],
    ["iv", "shade", ["V7 I", "Cad64 V7 I"]], ["♭VI", "shade", ["♭II6 V7 I", "V7 I", "Ger65 Cad64 V7 I"]], ["♭II6", "shade", ["V7 I", "Cad64 V7 I"]], ["♭II", "shade", ["♭II6 V7 I", "V65 I"]],
    ["V/V", "applied", ["V7 I", "V65 I"]], ["V/vi", "applied", ["vi ii6 V7 I", "vi IV V7 I"]], ["V/ii", "applied", ["ii V7 I", "ii6 V7 I"]], ["V7/V", "applied", ["V7 I"]], ["V7/vi", "applied", ["vi ii6 V7 I"]], ["V7/ii", "applied", ["ii V7 I"]], ["V7/IV", "applied", ["IV V7 I"]],
    ["Ger65", "enharmonic", ["Cad64 V7 I"]], ["vii°7", "enharmonic", ["I IV V7 I", "I ii6 V7 I"]], ["vii°65", "enharmonic", ["I6 IV V7 I", "I6 ii6 V7 I"]], ["vii°43", "enharmonic", ["I6 IV V7 I", "I6 ii6 V7 I"]], ["vii°42", "enharmonic", ["Cad64 V7 I", "V7 I"]], ["vii°7/V", "enharmonic", ["Cad64 V7 I", "V7 I"]],
  ],
  minor: [
    ["iv", "common", ["V7 i", "Cad64 V7 i"]], ["ii°6", "common", ["V7 i", "Cad64 V7 i"]], ["VI", "common", ["iv V7 i", "ii°6 V7 i"]], ["i", "common", ["iv V7 i", "ii°6 V7 i"]],
    ["III", "common", ["VI iv V7 i", "iv V7 i"]], ["V", "common", ["i iv V7 i", "V7 i"]], ["VII", "common", ["III iv V7 i", "III VI iv V7 i"]], ["V7", "common", ["i iv V7 i", "i ii°6 V7 i"]],
    ["♭II6", "shade", ["V7 i", "Cad64 V7 i"]], ["♭II", "shade", ["♭II6 V7 i", "V65 i"]],
    ["V/V", "applied", ["V7 i", "V65 i"]], ["V/iv", "applied", ["iv V7 i"]], ["V7/V", "applied", ["V7 i"]], ["V7/iv", "applied", ["iv V7 i"]], ["V7/III", "applied", ["III iv V7 i"]], ["V7/VI", "applied", ["VI iv V7 i"]],
    ["Ger65", "enharmonic", ["Cad64 V7 i"]], ["vii°7", "enharmonic", ["i iv V7 i"]], ["vii°65", "enharmonic", ["i6 iv V7 i"]], ["vii°43", "enharmonic", ["i6 iv V7 i"]], ["vii°42", "enharmonic", ["Cad64 V7 i", "V7 i"]], ["vii°7/V", "enharmonic", ["Cad64 V7 i", "V7 i"]],
  ],
};
const RANK: Record<Kind, number> = { common: 0, shade: 1, applied: 2, enharmonic: 3 };

const sound = (s: ChordSpec) => [chroma(bassTone(s)), ...[...new Set(s.tones.map(chroma))].sort((a, b) => a - b)].join();
const home = (k: Key) => (k.mode === "major" ? "I" : "i");
/** A door that is written the same in both keys is no surprise to the eye. */
const sameLetters = (a: ChordSpec, b: ChordSpec) => a.tones.every((t) => b.tones.some((u) => u.letter === t.letter && u.alter === t.alter));

const plays = (text: string, keys: Key[]): boolean => !!realize(read(text, keys), null, { closes: true })?.clean;

const known = new Map<string, Way[]>();
/** The ways from a to b, the plainest first: up to five, at most two of a kind, and never two through one chord. */
export function waysBetween(a: Key, b: Key): Way[] {
  const id = `${a.sharps}${a.mode}>${b.sharps}${b.mode}`;
  const had = known.get(id);
  if (had) return had;
  const into = INTO[b.mode].map(([label, kind, tails]) => ({ label, kind, tails, spec: read(label, [b])[0].spec }));
  const doors: (Way & { cost: number; tails: string[]; before: string })[] = [];
  OUT[a.mode].forEach(([label, kind, before], i) => {
    const spec = read(label, [a])[0].spec;
    into.forEach((x, k) => {
      if (sound(x.spec) !== sound(spec)) return;
      const both = RANK[kind] > RANK[x.kind] ? kind : x.kind;
      // the same sound under other letters is an enharmonic door, whatever its chords are called
      const as: Kind = both !== "enharmonic" && !sameLetters(spec, x.spec) ? "enharmonic" : both === "enharmonic" && sameLetters(spec, x.spec) ? "applied" : both;
      const tonicTwice = label === home(a) ? 8 : 0;
      doors.push({ out: label, into: x.label, kind: as, text: "", tails: x.tails, before: before ?? "", cost: RANK[as] * 20 + i + k * 1.1 + tonicTwice + (label.startsWith("V") && !label.includes("/") ? 4 : 0) });
    });
  });
  const out: Way[] = [];
  for (const d of doors.sort((x, y) => x.cost - y.cost)) {
    if (out.length === 5) break;
    if (out.some((w) => w.out === d.out) || out.filter((w) => w.kind === d.kind).length >= 2) continue;
    const lead = d.out === home(a) ? "" : `${home(a)} ${d.before ? `${d.before} ` : ""}`;
    const text = d.tails.map((t) => `${lead}${d.out}=${d.into} ${t}`).find((t) => plays(t, [a, b]));
    if (text) out.push({ out: d.out, into: d.into, kind: d.kind, text });
  }
  known.set(id, out);
  return out;
}

/* ================= a journey ================= */

export type Stop = { key: Key; /** which of the ways leads here from the stop before */ way?: number };
export type Journey = {
  steps: Step[];
  hands: Hands[];
  /** for every chord, the stop in whose key it is heard */
  at: number[];
  keys: Key[];
};
const OPENING = { major: "I IV V7", minor: "i iv V7" };

/** The whole way in chords: a home that is made plain, and one leg after another. */
export function travel(stops: Stop[]): Journey | null {
  const keys = stops.map((s) => s.key);
  // every leg begins with the tonic on which the one before it ended
  const chords = `${OPENING[keys[0].mode]} ${home(keys[0])}`.split(" ");
  for (let i = 1; i < stops.length; i++) {
    const ways = waysBetween(keys[i - 1], keys[i]);
    const way = ways[stops[i].way ?? 0] ?? ways[0];
    if (!way) return null;
    chords.pop();
    chords.push(...way.text.split(" "));
  }
  const steps = read(chords.join(" "), keys);
  let k = 0;
  const at = steps.map((s) => (s.label.includes("=") ? ++k : k));
  const model = realize(steps, 0, {}) ?? realize(steps, null, {});
  return model && { steps, hands: model.hands, at, keys };
}
/** Is anything against the hands of a journey? */
export const clean = (j: Journey) =>
  j.steps.every((step, i) => !faults({ step, hands: j.hands[i] }, i ? { step: j.steps[i - 1], hands: j.hands[i - 1] } : null, { ending: i === j.steps.length - 1 }).some((v) => v.severity === "error"));
