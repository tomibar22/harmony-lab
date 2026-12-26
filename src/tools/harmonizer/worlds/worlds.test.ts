import { describe, expect, it } from "vitest";
import { VoiceName } from "../../../engine/voiceLeading";
import { gridOf } from "../../../components/Passage";
import { fnOf } from "../../../twentieth/engine/axis";
import { spell } from "../../../twentieth/engine/scales";
import { fourthsOf, mod12, triadOf } from "../../../twentieth/engine/sonority";
import { line } from "../../../workbook/notes";
import { Key, SpelledPitch, keyOf, midiOf } from "../../../workbook/pitch";
import { EXAMPLES, rhythmOf } from "../examples";
import { toMusicXml } from "../musicxml";
import { Timed, timeLine } from "../time";
import { Ask, Bite, Chord, Offer, WORLDS, World, offer, others, tour } from "./engine";
import { BITES, LANGUAGES, sayOffer, storyOf } from "./explain";
import { layWorld } from "./page";

const pcs = (c: Chord) => new Set(c.notes.map((p) => mod12(midiOf(p))));
const pc = (p: SpelledPitch) => mod12(midiOf(p));

type Case = { name: string; key: Key; given: VoiceName; time: Timed };
/** the examples, and each soprano line again in the two middle voices */
const CASES: Case[] = EXAMPLES.filter((e) => !e.language).flatMap((e) => {
  const notes = line(e.notes);
  const make = (given: VoiceName, drop: number): Case => ({
    name: `${e.id} ${given}`, key: keyOf(...e.key), given,
    time: timeLine(notes.map((p, i) => ({ p: { ...p, octave: p.octave - drop }, dur: rhythmOf(e)[i] })), e.ends, e.meter ?? [4, 4], e.upbeat ?? 0),
  });
  return e.given === "s" ? [make("s", 0), make("a", 0), make("t", 1)] : [make(e.given, 0)];
});
const BITE: Bite[] = [1, 2, 3];
const all: { c: Case; ask: Ask; offers: Offer[] }[] = CASES.flatMap((c) => WORLDS.flatMap((world) => BITE.filter((b) => b === 2 || "sb".includes(c.given)).map((bite) => {
  const ask = { key: c.key, given: c.given, time: c.time, world, bite };
  return { c, ask, offers: offer(ask) };
})));
const name = (x: (typeof all)[number]) => `${x.c.name} ${x.ask.world} ${x.ask.bite}`;

describe("one line in other languages", () => {
  it("offers at least two settings of every example, in every voice and language", () => {
    for (const x of all) expect(x.offers.length, name(x)).toBeGreaterThanOrEqual(2);
  });

  it("never touches the given line", () => {
    for (const x of all)
      for (const o of x.offers)
        o.chords.forEach((c, i) => {
          expect(c.notes[c.at], name(x)).toEqual(x.c.time.slots[i].p);
          if (x.c.given === "s") expect(c.at).toBe(c.notes.length - 1);
          if (x.c.given === "b") expect(c.at).toBe(0);
        });
  });

  it("writes chords that two hands can play, from low to high and without double signs", () => {
    for (const x of all)
      for (const o of x.offers)
        for (const c of o.chords) {
          const m = c.notes.map(midiOf);
          m.slice(1).forEach((v, i) => expect(v, `${name(x)} ${c.label} ${m}`).toBeGreaterThan(m[i]));
          expect(m[0], `${name(x)} ${c.label}`).toBeGreaterThanOrEqual(33);
          expect(m[m.length - 1]).toBeLessThanOrEqual(86);
          expect(m[m.length - 1] - m[c.low], `${name(x)} ${c.label} ${m}`).toBeLessThanOrEqual(16);
          expect(m[c.low - 1] - m[0], `${name(x)} ${c.label} ${m}`).toBeLessThanOrEqual(16);
          for (const p of c.notes) expect(Math.abs(p.alter), `${name(x)} ${c.label}`).toBeLessThanOrEqual(1);
        }
  });

  const of = (w: World) => all.filter((x) => x.ask.world === w);
  it("stays in its mode, and leaves it only for a note that is not there", () => {
    for (const x of of("modal"))
      for (const o of x.offers)
        o.chords.forEach((c, i) => {
          const home = spell(o.home!.tonic, o.home!.mode).map(pc);
          const mode = spell(o.home!.tonic, c.mode!).map(pc);
          for (const p of pcs(c)) expect(mode, `${name(x)} ${c.label}`).toContain(p);
          if (c.mode !== o.home!.mode) expect(home).not.toContain(pc(x.c.time.slots[i].p));
        });
  });
  it("comes home at the end of a mode", () => {
    for (const x of of("modal"))
      for (const o of x.offers) {
        const last = o.chords[o.chords.length - 1];
        if (spell(o.home!.tonic, last.mode!).map(pc).filter((_, i) => i % 2 === 0 && i < 5).includes(pc(last.notes[last.at]))) expect(last.degree, `${name(x)} ${o.title}`).toBe(1);
      }
  });
  it("builds piles of fourths and nothing else", () => {
    for (const x of of("fourths")) for (const o of x.offers) for (const c of o.chords) {
      expect(fourthsOf(c.notes.map(midiOf)), `${name(x)} ${c.label}`).not.toBeNull();
      if (o.idea === "pile:pure") expect(c.kind).toMatch(/^P+$/);
    }
  });
  it("slides one shape along the line", () => {
    for (const x of of("planing"))
      for (const o of x.offers) {
        const shape = (c: Chord) => c.notes.slice(1).map((p) => midiOf(p) - midiOf(c.notes[c.at])).join();
        if (!o.shape!.diatonic && x.c.given !== "b") expect(new Set(o.chords.map(shape)).size, `${name(x)} ${o.title}`).toBe(1);
        if (o.shape!.bass === "pedal") expect(new Set(o.chords.map((c) => c.bass)).size).toBe(1);
      }
  });
  it("puts a triad in each hand of a polychord", () => {
    for (const x of of("poly")) for (const o of x.offers) for (const c of o.chords) {
      const m = c.notes.map(midiOf);
      const [low, high] = [triadOf(m.slice(0, c.low)), triadOf(m.slice(c.low))];
      expect([low?.root, low?.q, high?.root, high?.q], `${name(x)} ${c.label}`).toEqual([c.lower!.root, c.lower!.q, c.upper!.root, c.upper!.q]);
    }
  });
  it("ends an axis setting on the tonic axis", () => {
    for (const x of of("axis"))
      for (const o of x.offers) {
        const t = mod12(midiOf({ ...x.c.key.tonic, octave: 4 }));
        expect(fnOf(o.chords[o.chords.length - 1].root, t), `${name(x)} ${o.title}`).toBe("T");
      }
  });

  it("offers settings that differ from one another, and goes on when asked", () => {
    for (const x of all.filter((y) => y.ask.bite === 2)) {
      const more = offer(x.ask, 3, x.offers);
      const seen = [...x.offers, ...more].map((o) => o.chords.map((c) => `${c.id}${c.bass}`).join());
      expect(new Set(seen).size, name(x)).toBe(seen.length);
    }
  }, 30000);
  it("keeps what is locked and swaps one chord at a time", () => {
    for (const x of all.filter((y) => y.ask.bite === 2)) {
      const o = x.offers[0];
      const at = Math.floor(o.chords.length / 2);
      const swaps = others(x.ask, o, at);
      expect(swaps.length, name(x)).toBeGreaterThan(0);
      for (const c of swaps) {
        expect(c.id).not.toBe(o.chords[at].id);
        expect(c.notes[c.at]).toEqual(o.chords[at].notes[o.chords[at].at]);
      }
      const locks = o.chords.map((c, i) => (i === at ? c.id : null));
      for (const again of offer({ ...x.ask, locks })) expect(again.chords[at].id, name(x)).toBe(o.chords[at].id);
    }
  }, 30000);
  it("tours all the languages", () => {
    const { key, given, time } = CASES[0];
    expect(tour({ key, given, time, bite: 2 }).map((o) => o.world)).toEqual(WORLDS);
  });
});

describe("the page of the other languages", () => {
  it("keeps the rhythm of the line and fills every bar", () => {
    for (const x of all)
      for (const o of x.offers) {
        const page = layWorld(o.chords, x.c.time, x.c.given);
        const total = page.bars.reduce((a, b) => a + b, 0);
        for (const v of page.voices) expect(v.notes.reduce((s, n) => s + n.dur, 0)).toBeCloseTo(total, 5);
        expect(page.colOf.every((c) => c >= 0)).toBe(true);
        const { cols } = gridOf(page.voices, page.bars);
        o.chords.forEach((c, i) => {
          const here = page.voices.flatMap((v, vi) => v.notes.flatMap((n, k) => (n.p && page.slotOf[cols[vi][k]] === i ? [n.p, ...(n.more ?? [])] : [])));
          const held = x.c.time.slots[i].held ? 1 : 0;
          expect(new Set(here.map(midiOf)).size + held, `${name(x)} ${i}`).toBeGreaterThanOrEqual(c.notes.length);
        });
      }
  });
  it("saves every chord as MusicXML", () => {
    for (const x of all.filter((y) => y.ask.bite === 3)) {
      const o = x.offers[0];
      const page = layWorld(o.chords, x.c.time, x.c.given);
      const file = toMusicXml({ key: x.c.key, meter: x.c.time.meter, page, labels: o.chords.map((c) => c.label), ends: new Set(x.c.time.ends), title: "x" });
      expect(file.match(/<words /g)?.length).toBe(o.chords.length);
      expect(file.match(/<pitch>/g)?.length).toBe(page.voices.flatMap((v) => v.notes).reduce((s, n) => s + (n.p ? 1 + (n.more?.length ?? 0) : 0), 0));
      expect(file).not.toMatch(/undefined|NaN/);
    }
  });
});

describe("the words", () => {
  const texts = [
    ...LANGUAGES.flatMap((l) => [l.label, l.hint]), ...Object.values(BITES).flatMap((b) => Object.values(b)),
    ...all.flatMap((x) => x.offers.flatMap((o) => [o.title, sayOffer(o), ...o.chords.flatMap((_, i) => { const s = storyOf(o, i, x.c.key, x.c.given); return [s.role, ...s.lines]; })])),
  ];
  it("speak the house language", () => {
    for (const t of new Set(texts)) expect(t).not.toMatch(/\u0302|מושלם|מושלמ|\u2014|undefined|null|NaN/);
  });
  it("always have something to say", () => {
    for (const x of all) for (const o of x.offers) {
      expect(sayOffer(o).length, `${name(x)} ${o.idea}`).toBeGreaterThan(10);
      o.chords.forEach((_, i) => expect(storyOf(o, i, x.c.key, x.c.given).lines[0].length, name(x)).toBeGreaterThan(3));
    }
  });
});
