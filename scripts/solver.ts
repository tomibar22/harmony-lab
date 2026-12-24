/** Authoring aid, not part of the app: completes missing voices for workbook data.
 *
 *  Give it numerals and whatever is already decided ("." for a free note) and it
 *  returns the smoothest legal realizations under the rules of a unit. Used to
 *  draft model solutions - the ear and the tests still have the last word.
 *
 *    npx esbuild my-draft.ts --bundle --platform=node --outfile=/tmp/d.cjs && node /tmp/d.cjs
 */

import { ChordSpec, chroma, parseProgression } from "../src/engine/chords";
import { checkWriting, rulesFor } from "../src/engine/tonal";
import { RANGES, RuleId, SatbChord, VOICES, VoiceName } from "../src/engine/voiceLeading";
import { note, noteText, words } from "../src/workbook/notes";
import { Mode, SpelledPitch, findKey, midiOf } from "../src/workbook/pitch";

export type Draft = {
  key: [string, Mode];
  to?: [string, Mode][];
  rn: string;
  s?: string;
  a?: string;
  t?: string;
  b?: string;
  unit: number;
  sequence?: [number, number];
  off?: RuleId[];
  on?: RuleId[];
  /** keep the soprano melodic when it is free */
  top?: number;
  open?: boolean;
};

export type Realization = { cost: number; s: string; a: string; t: string; b: string; notes: string[] };

const inRange = (t: SpelledPitch, v: VoiceName) => {
  const out: SpelledPitch[] = [];
  for (let o = 1; o <= 6; o++) {
    const p = { ...t, octave: o };
    if (midiOf(p) >= RANGES[v][0] && midiOf(p) <= RANGES[v][1]) out.push(p);
  }
  return out;
};

export function solve(d: Draft, keep = 40): Realization[] {
  const key = findKey(...d.key);
  const labels = words(d.rn);
  const specs = parseProgression(labels, [key, ...(d.to ?? []).map((k) => findKey(...k))]) as ChordSpec[];
  const given = VOICES.map((v) => (d[v] ? words(d[v]!) : labels.map(() => ".")));
  given.forEach((g, i) => {
    if (g.length !== labels.length) throw new Error(`voice ${VOICES[i]}: ${g.length} notes for ${labels.length} chords`);
  });
  const rules = rulesFor(d.unit, { off: d.off, on: d.on });
  const inSeq = (i: number) => !!d.sequence && i >= d.sequence[0] && i <= d.sequence[1];

  const voicings = (spec: ChordSpec, i: number): SatbChord[] => {
    const cand = (v: VoiceName, vi: number) => {
      const g = given[vi][i];
      if (g !== ".") return [note(g)];
      if (v === "b") return inRange(spec.tones[spec.bassIdx], v);
      return spec.tones.flatMap((t) => inRange(t, v));
    };
    const [S, A, T, B] = VOICES.map(cand);
    const out: SatbChord[] = [];
    for (const b of B)
      for (const t of T) {
        if (midiOf(t) < midiOf(b)) continue;
        for (const a of A) {
          if (midiOf(a) < midiOf(t) || midiOf(a) - midiOf(t) > 12) continue;
          for (const s of S) {
            if (midiOf(s) < midiOf(a) || midiOf(s) - midiOf(a) > 12) continue;
            const c = { s, a, t, b };
            const bad = checkWriting([c], [spec], { rules, sequence: inSeq(i) ? [0, 0] : undefined });
            if (!bad.length) out.push(c);
          }
        }
      }
    return out;
  };

  const still = (c: SatbChord, spec: ChordSpec) => {
    let x = 0;
    const span = midiOf(c.t) - midiOf(c.b);
    if (span > 19) x += 0.6;
    if (midiOf(c.s) === midiOf(c.a) || midiOf(c.a) === midiOf(c.t) || midiOf(c.t) === midiOf(c.b)) x += 0.7;
    if (new Set(VOICES.map((v) => chroma(c[v]))).size < Math.min(4, spec.tones.length)) x += 0.4;
    if (spec.kind === "triad" && spec.bassIdx === 0) {
      const thirds = VOICES.filter((v) => chroma(c[v]) === chroma(spec.tones[1])).length;
      if (thirds > 1) x += 0.8;
    }
    return x;
  };

  const step = (a: SatbChord, b: SatbChord, i: number): number | null => {
    const last = i === specs.length - 1;
    const v = checkWriting([a, b], [specs[i - 1], specs[i]], {
      rules,
      closes: last && !d.open,
      sequence: inSeq(i) ? [0, 1] : undefined,
    }).filter((x) => x.chordIndex === 1);
    if (v.some((x) => x.severity === "error")) return null;
    let x = v.length * 6;
    for (const n of ["a", "t"] as const) {
      const m = Math.abs(midiOf(b[n]) - midiOf(a[n]));
      x += m * 0.12 + (m > 4 ? 0.5 : 0);
    }
    const top = Math.abs(midiOf(b.s) - midiOf(a.s));
    x += (d.top ?? 1) * (top === 0 ? 0.25 : top <= 2 ? 0 : top <= 4 ? 0.4 : 1);
    const bass = Math.abs(midiOf(b.b) - midiOf(a.b));
    x += bass > 7 ? 0.8 : 0;
    return x;
  };

  type Node = { c: SatbChord; cost: number; prev: Node | null };
  let row: Node[] = voicings(specs[0], 0).map((c) => ({ c, cost: still(c, specs[0]), prev: null }));
  if (!row.length) throw new Error(`no voicing for chord 1 (${labels[0]})`);
  for (let i = 1; i < specs.length; i++) {
    const here = voicings(specs[i], i);
    if (!here.length) throw new Error(`no voicing for chord ${i + 1} (${labels[i]})`);
    const next: Node[] = [];
    for (const c of here) {
      const base = still(c, specs[i]);
      const options: Node[] = [];
      for (const p of row) {
        const s = step(p.c, c, i);
        if (s != null) options.push({ c, cost: p.cost + s + base, prev: p });
      }
      options.sort((x, y) => x.cost - y.cost);
      next.push(...options.slice(0, 4));
    }
    if (!next.length) throw new Error(`dead end between chords ${i} and ${i + 1} (${labels[i - 1]}–${labels[i]})`);
    next.sort((x, y) => x.cost - y.cost);
    row = next.slice(0, Math.max(700, keep));
  }
  return row.slice(0, keep).map((n) => {
    const cs: SatbChord[] = [];
    for (let p: Node | null = n; p; p = p.prev) cs.unshift(p.c);
    const text = (v: VoiceName) => cs.map((c) => noteText(c[v])).join(" ");
    const remarks = checkWriting(cs, specs, { rules, sequence: d.sequence, closes: !d.open });
    return {
      cost: Math.round(n.cost * 100) / 100,
      s: text("s"),
      a: text("a"),
      t: text("t"),
      b: text("b"),
      notes: remarks.map((r) => `${r.chordIndex}:${r.rule}`),
    };
  });
}

/** Print the best few realizations, ready to paste. */
export function show(title: string, d: Draft, n = 1) {
  try {
    const all = solve(d);
    console.log(`\n# ${title}  (${d.key.join(" ")}) ${d.rn}`);
    all.slice(0, n).forEach((r) =>
      console.log(
        `  ${r.cost} ${r.notes.join(" ")}\n  s: "${r.s}",\n  a: "${r.a}",\n  t: "${r.t}",\n  b: "${r.b}",`
      )
    );
  } catch (e) {
    console.log(`\n# ${title}: FAILED ${(e as Error).message}`);
  }
}

export type Planted = { cost: number; at: number; message: string; lines: { s: string; a: string; t: string; b: string }; fix: string };

/** Spoil a clean passage so that exactly one rule is broken: tries every change
 *  of one voice on one or two neighbouring chords, least conspicuous first. */
export function plantAll(d: Draft, rule: RuleId, voices: VoiceName[] = VOICES, depth = 14): Planted[] {
  const key = findKey(...d.key);
  const specs = parseProgression(words(d.rn), [key, ...(d.to ?? []).map((k) => findKey(...k))]) as ChordSpec[];
  const rules = rulesFor(d.unit, { off: d.off, on: d.on });
  const opts = { rules, sequence: d.sequence, closes: !d.open };
  const seen = new Set<string>();
  const hits: Planted[] = [];
  for (const r of solve(d).filter((x) => !x.notes.length).slice(0, depth)) {
    const base = VOICES.map((v) => words(r[v]).map(note));
    const tones = (i: number, v: VoiceName) =>
      v === "b" ? inRange(specs[i].tones[specs[i].bassIdx], v) : specs[i].tones.flatMap((t) => inRange(t, v));
    const test = (vi: number, change: [number, SpelledPitch][]) => {
      const g = base.map((l) => [...l]);
      let cost = r.cost;
      change.forEach(([i, p]) => {
        cost += 3 + Math.abs(midiOf(p) - midiOf(g[vi][i])) * 0.2;
        g[vi][i] = p;
      });
      for (let i = 1; i < specs.length; i++) cost += Math.abs(midiOf(g[vi][i]) - midiOf(g[vi][i - 1])) * 0.08;
      const chords = specs.map((_, i) => ({ s: g[0][i], a: g[1][i], t: g[2][i], b: g[3][i] }));
      const found = checkWriting(chords, specs, opts);
      if (found.length !== 1 || found[0].rule !== rule) return;
      const v = VOICES[vi];
      const bad = g[vi].map(noteText).join(" ");
      if (seen.has(v + bad)) return;
      seen.add(v + bad);
      hits.push({
        cost,
        at: found[0].chordIndex,
        message: found[0].message,
        lines: { s: r.s, a: r.a, t: r.t, b: r.b, [v]: bad },
        fix: r[v],
      });
    };
    for (const v of voices) {
      const vi = VOICES.indexOf(v);
      for (let i = 0; i < specs.length; i++)
        for (const p of tones(i, v)) {
          // a forgotten accidental: the right line on the staff, the wrong colour
          if (rule === "wrong-tone" || rule === "wrong-bass") {
            for (const alter of [-1, 1])
              if (midiOf(p) === midiOf(base[vi][i])) test(vi, [[i, { ...p, alter: p.alter + alter }]]);
            continue;
          }
          if (midiOf(p) === midiOf(base[vi][i])) continue;
          test(vi, [[i, p]]);
          if (i + 1 < specs.length)
            for (const q of tones(i + 1, v)) if (midiOf(q) !== midiOf(base[vi][i + 1])) test(vi, [[i, p], [i + 1, q]]);
        }
    }
  }
  return hits.sort((x, y) => x.cost - y.cost);
}

/** Print the best few ways to plant an error. */
export function plant(title: string, d: Draft, rule: RuleId, n = 3, voices: VoiceName[] = VOICES) {
  try {
    const hits = plantAll(d, rule, voices);
    console.log(`\n# ${title} [${rule}] (${d.key.join(" ")}) ${d.rn}  - ${hits.length} hits`);
    hits.slice(0, n).forEach((h) => console.log(`  ${h.at}: ${h.message}\n  ${JSON.stringify(h.lines)}  fix ${h.fix}`));
  } catch (e) {
    console.log(`\n# ${title}: FAILED ${(e as Error).message}`);
  }
}
