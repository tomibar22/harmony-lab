import { describe, expect, it } from "vitest";
import { chroma, displayLabel, parseProgression } from "../../engine/chords";
import { checkSyntax } from "../../engine/syntax";
import { checkWriting, errorsOf, rulesFor } from "../../engine/tonal";
import { VOICES } from "../../engine/voiceLeading";
import { line } from "../../workbook/notes";
import { Mode, findKey, keyOf, midiOf } from "../../workbook/pitch";
import { UNITS } from "../../units/registry";
import { LEVEL_FAMILIES, Level, vocabulary } from "./vocab";
import { Proposal, Request, alternatives, distance, propose } from "./engine";
import { EXAMPLES } from "./examples";
import { TITLES, captions, flavour, sentence, storyOf, unitOf } from "./explain";
import { toMusicXml } from "./musicxml";
import { readLine } from "./reading";

const key = (he: string, mode: Mode) => findKey(he, mode);
const request = (notes: string, o: Partial<Request> = {}): Request => ({
  key: key("דו", "major"), given: "s", line: line(notes), level: 3, ...o,
});
const fromExample = (id: string, level?: Level): Request => {
  const e = EXAMPLES.find((x) => x.id === id)!;
  return { key: keyOf(...e.key), given: e.given, line: line(e.notes), ends: e.ends, level: level ?? e.level };
};

/** The page itself, read back from its labels and judged phrase by phrase by
 *  the workbooks' checker - nothing here trusts the engine's own review. */
function faults(req: Request, p: Proposal): string[] {
  const { chords, labels, keys } = p.setting;
  const specs = parseProgression(labels, keys.map((k) => k.key));
  const out: string[] = specs.flatMap((s, i) => (s ? [] : [`${labels[i]} unreadable`]));
  let from = 0;
  for (const e of [...(req.ends ?? []), chords.length - 1]) {
    const [c, s] = [chords.slice(from, e + 1), specs.slice(from, e + 1)];
    const outside = (v: { rule: string; voices: string[] }) => v.rule === "range" && v.voices[0] === req.given;
    out.push(
      ...errorsOf([...checkWriting(c, s, { rules: rulesFor(28), closes: e === chords.length - 1 }), ...checkSyntax(s)])
        .filter((v) => !outside(v))
        .map((v) => `${labels.map(displayLabel).join(" ")} @${from + v.chordIndex} ${v.rule}: ${v.message}`)
    );
    from = e + 1;
  }
  return out;
}

const keeps = (req: Request, p: Proposal) => p.setting.chords.every((c, i) => midiOf(c[req.given]) === midiOf(req.line[i]));

describe("proposals", () => {
  const cases: [string, Request][] = [
    ...EXAMPLES.map((e): [string, Request] => [e.id, fromExample(e.id)]),
    ["level 1", request("G4 F4 E4 D4 C4", { level: 1 })],
    ["level 5", request("G4 F4 E4 D4 C4", { level: 5 })],
    ["minor", request("G4 A4 Bb4 A4 D5 C5 Bb4 A4 G4", { key: key("סול", "minor"), level: 2 })],
    ["alto", request("G4 A4 G4 G4 F4 E4", { given: "a", level: 2 })],
    ["tenor", request("E3 F3 G3 A3 G3 G3 E3", { given: "t", level: 2 })],
  ];
  it.each(cases)("%s: clean, faithful to the line, home at the end", (_, req) => {
    const { proposals } = propose(req);
    expect(proposals.length).toBeGreaterThanOrEqual(req.level === 1 ? 1 : 3);
    for (const p of proposals) {
      expect(faults(req, p)).toEqual([]);
      expect(keeps(req, p)).toBe(true);
      expect(p.setting.opts[p.setting.opts.length - 1].key).toBe(0);
    }
  });

  it("differ from one another, and go on differing", () => {
    const req = fromExample("danket");
    const first = propose(req, 5);
    const next = propose(req, 3, first.proposals);
    const all = [...first.proposals, ...next.proposals];
    expect(next.proposals.length).toBeGreaterThan(0);
    all.forEach((p, i) => all.slice(0, i).forEach((q) => expect(distance(p.setting, q.setting)).toBeGreaterThan(0.1)));
  });

  it("do what their name says", () => {
    const { proposals } = propose(fromExample("passion"), 8);
    const away = proposals.find((p) => p.idea === "journey");
    expect(away?.setting.keys.length).toBeGreaterThan(1);
    const bass = proposals.find((p) => p.idea === "singing")!.setting.chords.map((c) => midiOf(c.b));
    const steps = bass.slice(1).filter((b, i) => Math.abs(b - bass[i]) <= 2).length;
    expect(steps).toBeGreaterThan(bass.length / 2);
  });

  it("stay inside the chosen vocabulary", () => {
    const plain = propose(fromExample("danket", 1)).proposals.flatMap((p) => p.setting.opts);
    expect(plain.every((o) => o.family === "primary")).toBe(true);
    const barred = propose({ ...fromExample("danket"), without: ["applied", "sixfour"] }).proposals;
    expect(barred.length).toBeGreaterThan(0);
    for (const p of barred) expect(p.setting.opts.some((o) => o.family === "applied" || o.family === "sixfour" || o.key !== 0)).toBe(false);
  });

  it("close as asked", () => {
    const req = request("E4 F4 G4 A4 G4");
    const kinds = (finish: Request["finish"]) => propose({ ...req, finish }).proposals.map((p) => p.setting.cadences[p.setting.cadences.length - 1].kind);
    expect(new Set(kinds("half"))).toEqual(new Set(["half"]));
    const down = propose({ ...request("G4 A4 G4 F4 E4"), finish: "plagal" }).proposals;
    expect(down.length).toBeGreaterThan(0);
    expect(down.every((p) => p.setting.cadences[0].kind === "plagal")).toBe(true);
  });

  it("keep a locked chord", () => {
    const req = fromExample("danket");
    const locks = req.line.map((_, i) => (i === 3 ? { id: "ii65", key: 0 } : null));
    const { proposals } = propose({ ...req, locks });
    expect(proposals.length).toBeGreaterThan(1);
    for (const p of proposals) {
      expect(p.setting.opts[3].id).toBe("ii65");
      expect(faults(req, p)).toEqual([]);
    }
  });

  it("with Bach's licences still break no rule of the voices", () => {
    const req: Request = { ...fromExample("passion"), strictness: "bach", character: "chorale" };
    const { proposals } = propose(req);
    expect(proposals.length).toBeGreaterThan(2);
    for (const p of proposals) expect(p.setting.remarks.filter((v) => v.severity === "error")).toEqual([]);
  });

  it("say where the line does not fit instead of guessing", () => {
    const req = request("E4 F4 F#4 G4 D4 C4", { level: 1 });
    const a = propose(req);
    expect(a.proposals).toEqual([]);
    expect(a.stuck).toEqual([2]);
    expect(propose({ ...req, level: 3 }).proposals.length).toBeGreaterThan(0);
  });

  it("answer a whole hymn in reasonable time", () => {
    const t = performance.now();
    propose(fromExample("hundredth"));
    expect(performance.now() - t).toBeLessThan(8000);
  }, 20000);
});

describe("changing one chord", () => {
  const req = fromExample("danket");
  const { net, proposals } = propose(req);
  const now = proposals[0].setting;

  it("offers clean replacements and leaves the rest nearly as it was", () => {
    for (const at of [1, 3, 4, 8, 11]) {
      const { options } = alternatives(net!, now, at);
      expect(options.length).toBeGreaterThan(0);
      for (const o of options) {
        expect(o.setting.opts[at].sound === now.opts[at].sound && o.setting.opts[at].key === now.opts[at].key).toBe(false);
        expect(faults(req, { idea: "steady", setting: o.setting, path: o.path })).toEqual([]);
        expect(o.changes.length).toBeLessThanOrEqual(6);
      }
    }
  });

  it("respects locks around it, and explains every refusal", () => {
    const locks = now.opts.map((o, i) => (i === 3 ? null : { id: o.id, key: o.key }));
    const { options, refused } = alternatives(net!, now, 3, locks);
    for (const o of options) expect(o.changes).toEqual([3]);
    expect(refused.length).toBeGreaterThan(0);
    for (const r of refused) expect(r.why.length).toBeGreaterThan(5);
  });
});

describe("reading the line", () => {
  const kinds = (req: Request) => readLine(req.key, req.given, req.line, req.ends ?? []).map((r) => r.kind);

  it("finds something to say on every example, and no more than six things", () => {
    for (const e of EXAMPLES) {
      const n = kinds(fromExample(e.id)).length;
      expect(n).toBeGreaterThan(0);
      expect(n).toBeLessThanOrEqual(6);
    }
  });

  it("notices a chromatic note and a leading tone that falls", () => {
    const texts = readLine(key("דו", "major"), "s", line("G4 C5 B4 Bb4 A4 G4"), []).map((r) => r.text);
    expect(texts.some((t) => t.includes("{♭7}"))).toBe(true);
    expect(texts.some((t) => t.startsWith("{7} לא עולה"))).toBe(true);
  });
});

describe("explaining", () => {
  const all = EXAMPLES.flatMap((e) => propose({ ...fromExample(e.id), level: 5 }).proposals);

  it("has a name, a sentence and a story for everything, linked to a real unit", () => {
    for (const p of all) {
      expect(TITLES[p.idea]).toBeTruthy();
      expect(sentence(p.idea, p.setting)).not.toMatch(/undefined|NaN|null|\s{2}|^[: ]/);
      p.setting.opts.forEach((o, i) => {
        const story = storyOf(p.setting, i);
        expect(story.role + story.lines.join(" ")).not.toMatch(/undefined|NaN|null/);
        expect(UNITS.find((u) => u.id === story.unit)?.ready).toBe(true);
        expect(flavour(o, p.setting.opts[0])).toBeTruthy();
      });
    }
  });

  it("tells two takes on one idea apart", () => {
    const req = fromExample("danket");
    const first = propose(req).proposals;
    const names = captions([...first, ...propose(req, 3, first).proposals]).map((c) => c.title);
    expect(new Set(names).size).toBe(names.length);
  });

  it("names a unit for the whole vocabulary", () => {
    for (const mode of ["major", "minor"] as const)
      for (const o of vocabulary(key("לה", mode), 0, 5, new Set(LEVEL_FAMILIES[5]))) expect(UNITS.find((u) => u.id === unitOf(o))?.ready).toBe(true);
  });

  it("writes every note into the exported file", () => {
    const req = fromExample("danket");
    const { chords, labels } = propose(req).proposals[0].setting;
    const file = toMusicXml({ key: req.key, chords, labels, ends: new Set([...req.ends!, chords.length - 1]), title: "x" });
    const pcs = [...file.matchAll(/<step>(\w)<\/step>(?:<alter>(-?\d)<\/alter>)?<octave>(\d)/g)].map((m) => ("C D EF G A B".indexOf(m[1]) + Number(m[2] ?? 0) + 12) % 12);
    expect(pcs.length).toBe(chords.length * 4);
    const count = (xs: number[]) => xs.sort((a, b) => a - b).join();
    expect(count(pcs)).toBe(count(chords.flatMap((c) => VOICES.map((v) => chroma(c[v])))));
    // every bar is as long as it says, in every voice
    for (const bar of file.split("<measure").slice(1)) {
      const back = [...bar.matchAll(/<backup><duration>(\d+)/g)].map((m) => Number(m[1]));
      expect(new Set(back).size).toBe(1);
      expect(back[0]).toBeLessThanOrEqual(4);
    }
  });
});
