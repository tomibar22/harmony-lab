/** Where everything that can be played stands: shelves, groups on a shelf, entries in a group.
 *  The modulations are arranged by where they lead, everything else by what it teaches. */

import { mod12 } from "../../engine/chords";
import { Key, Mode, keyOf } from "../../workbook/pitch";
import { Drill, TOPICS, keysOf, textOf } from "./drills";
import { MODULATIONS } from "./modulations";
import { TUNES, Tune } from "./tunes";

export type At = { sharps: number; mode: Mode };
export type Entry = { id: string; name: string; /** the mode it is shown and opened in */ mode: Mode; drill?: Drill; tune?: Tune; /** a word on the way it takes, when that is not the plain one */ way?: string };
export type Group = { id: string; name: string; /** the degree a modulation leads to */ goal?: string; /** beyond the nearest keys */ far?: boolean; entries: Entry[] };
export type Shelf = { id: "base" | "color" | "mod" | "works"; name: string; groups: Group[] };

/* ================= where a modulation leads ================= */

type Goal = { goal: string; name: string; semis: number; mode: Mode; far?: boolean };
const GOALS: Record<Mode, Goal[]> = {
  major: [
    { goal: "V", name: "אל הדומיננטה", semis: 7, mode: "major" },
    { goal: "IV", name: "אל הסובדומיננטה", semis: 5, mode: "major" },
    { goal: "vi", name: "אל הסובמדיאנטה", semis: 9, mode: "minor" },
    { goal: "iii", name: "אל המדיאנטה", semis: 4, mode: "minor" },
    { goal: "ii", name: "אל הסופרטוניקה", semis: 2, mode: "minor" },
    { goal: "II", name: "טון למעלה, במז׳ור", semis: 2, mode: "major", far: true },
    { goal: "♭VII", name: "טון למטה, במז׳ור", semis: 10, mode: "major", far: true },
    { goal: "vii", name: "חצי טון למטה, במינור", semis: 11, mode: "minor", far: true },
  ],
  minor: [
    { goal: "v", name: "אל הדומיננטה", semis: 7, mode: "minor" },
    { goal: "iv", name: "אל הסובדומיננטה", semis: 5, mode: "minor" },
    { goal: "VI", name: "אל הסובמדיאנטה", semis: 8, mode: "major" },
    { goal: "III", name: "אל המדיאנטה", semis: 3, mode: "major" },
    { goal: "VII", name: "אל הסובטוניקה", semis: 10, mode: "major" },
    { goal: "♭II", name: "אל הנפוליטני", semis: 1, mode: "major", far: true },
    { goal: "vii", name: "טון למטה, במינור", semis: 10, mode: "minor", far: true },
    { goal: "ii", name: "טון למעלה, במינור", semis: 2, mode: "minor", far: true },
  ],
};
const tonicPc = (k: At) => mod12(k.sharps * 7 + (k.mode === "minor" ? 9 : 0));
/** The degree a drill modulates to, seen from a home in this mode. */
export function goalOf(d: Drill, mode: Mode): Goal | undefined {
  const to = d.to?.[mode];
  if (!to) return undefined;
  const semis = mod12(tonicPc({ sharps: to.by, mode: to.mode }) - tonicPc({ sharps: 0, mode }));
  return GOALS[mode].find((g) => g.semis === semis && g.mode === to.mode);
}

/* ================= the shelves ================= */

const other = (m: Mode): Mode => (m === "major" ? "minor" : "major");
const entryOf = (d: Drill, mode: Mode, way?: string): Entry => ({ id: d.id, name: d.name, drill: d, mode: textOf(d, mode) ? mode : other(mode), way });

function build(mode: Mode): Shelf[] {
  const plain = TOPICS.filter((t) => !MODULATIONS.some((m) => m.name === t.name)).map((t): Group => ({ id: t.drills[0].id, name: t.name, entries: t.drills.map((d) => entryOf(d, mode)) }));
  const moving = MODULATIONS.flatMap((g, k) => g.drills.filter((d) => d[mode]).map((d) => ({ entry: entryOf(d, mode, k === 1 && goalOf(d, mode)!.goal !== "♭II" ? "דרך הנפוליטני" : undefined), goal: goalOf(d, mode)!.goal })));
  return [
    { id: "base", name: "יסודות", groups: plain.slice(0, 5) },
    { id: "color", name: "ספטאקורדים וצבע", groups: plain.slice(5, 10) },
    {
      id: "mod",
      name: "מודולציות",
      groups: GOALS[mode].map((g) => ({ id: `to-${g.goal}`, name: g.name, goal: g.goal, far: g.far, entries: moving.filter((m) => m.goal === g.goal).map((m) => m.entry) })).filter((g) => g.entries.length),
    },
    {
      id: "works",
      name: "יצירות ומנגינות",
      groups: [...plain.slice(10), { id: "tunes", name: "מנגינות להרמון", entries: TUNES.map((t) => ({ id: `tune-${t.id}`, name: t.name, tune: t, mode: t.mode })) }],
    },
  ];
}
const SHELVES: Record<Mode, Shelf[]> = { major: build("major"), minor: build("minor") };
export const shelves = (mode: Mode): Shelf[] => SHELVES[mode];

export type Place = { shelf: Shelf; group: Group; /** counted from 0 inside the group */ at: number; entry: Entry; prev?: Entry; next?: Entry };
/** Where an entry stands, and what stands beside it. */
export function placeOf(id: string, mode: Mode): Place | undefined {
  const all = shelves(mode).flatMap((shelf) => shelf.groups.flatMap((group) => group.entries.map((entry, at) => ({ shelf, group, at, entry }))));
  const i = all.findIndex((x) => x.entry.id === id);
  return i < 0 ? undefined : { ...all[i], prev: all[i - 1]?.entry, next: all[i + 1]?.entry };
}

/* ================= keys ================= */

/** The same tonic in the other mode, by the name the circle has for it. */
export function inMode(at: At, mode: Mode): At {
  if (mode === at.mode) return { sharps: at.sharps, mode };
  const sharps = at.sharps + (mode === "minor" ? -3 : 3);
  return { mode, sharps: sharps < -5 ? sharps + 12 : sharps > 6 ? sharps - 12 : sharps };
}
/** Home and goal, by name. */
export const wayOf = (d: Drill, at: At): Key[] => keysOf(d, keyOf(at.sharps, at.mode));

/* ================= search ================= */

const NUMERALS = /^[b♭#♯]?(?:[IVX]+|[ivx]+|Ger|It|Fr|Cad)[°ø\d]*(?=$|[\s/=])/;
export const chainOf = (e: Entry) => (e.drill ? textOf(e.drill, e.mode)! : "");
/** By name, by what is said of it, by its degrees ("ii65 V"), or by the key it leads to. */
export function search(query: string, at: At): Group[] {
  const q = query.trim().replace(/\s+/g, " ");
  if (!q) return [];
  const degrees = NUMERALS.test(q) && !/[א-ת]/.test(q) ? ` ${q.replace(/b(?=[ivIV])/g, "♭").replace(/#(?=[ivIV])/g, "♯")}` : null;
  const said = q.toLowerCase().replace(/[׳’]/g, "'");
  const words = said.split(" ");
  // the full name of a key asks for the ways that lead to it
  const toKey = /^(?:דו|רה|מי|פה|סול|לה|סי)[♭♯]? (?:מז׳ור|מינור)$/i.test(said);
  const seen = new Set<string>();
  return [at.mode, other(at.mode)].flatMap((mode) => {
    const home = inMode(at, mode);
    return shelves(mode).flatMap((s) =>
      s.groups.flatMap((g) => {
        const entries = g.entries.filter((e) => {
          if (seen.has(e.id)) return false;
          const chain = ` ${chainOf(e).replace(/\{\d\}/g, "").replace(/Cad64/g, "V64").replace(/=/g, " ")} `;
          const goal = g.goal && e.drill ? wayOf(e.drill, home)[1].nameHe : "";
          const text = [e.name, e.drill?.say ?? e.tune?.credit, g.name, s.name, e.way, goal].join(" ").toLowerCase();
          const fits = toKey ? goal.toLowerCase() === said : degrees ? chain.includes(degrees) : words.every((w) => text.includes(w));
          if (fits) seen.add(e.id);
          return fits;
        });
        return entries.length ? [{ ...g, id: `${mode}-${g.id}`, name: g.goal ? `${mode === "major" ? "ממז׳ור" : "ממינור"}: ${g.name}` : g.name, entries }] : [];
      })
    );
  });
}
