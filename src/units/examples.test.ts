import { describe, expect, it } from "vitest";
import { gridOf } from "../components/Passage";
import { LessonExample, noteAt, readExample, soundingAt, tokens } from "../components/examples";
import { chroma, mod12, parseProgression } from "../engine/chords";
import { checkWriting, errorsOf, rulesFor } from "../engine/tonal";
import { VOICES, SatbChord } from "../engine/voiceLeading";
import { words } from "../workbook/notes";
import { note } from "../workbook/notes";
import { findKey, midiOf } from "../workbook/pitch";

const files = import.meta.glob<Record<string, LessonExample>>("./unit*/examples.ts", { eager: true });

/** The approaches that a lesson shows as mistakes. */
const WRONG = new Set(["INTO_SIMILAR"]);

for (const [path, examples] of Object.entries(files)) {
  const unit = Number(/unit(\d+)/.exec(path)![1]);
  describe(`lesson examples of unit ${unit}`, () => {
    for (const [name, x] of Object.entries(examples)) {
      const read = readExample(x);
      const grid = gridOf(read.voices);

      it(`${name}: full bars, and a label for every column`, () => {
        for (const bars of read.allBars) expect(bars).toEqual(read.allBars[0]);
        if (x.meter) {
          const full = (x.meter[0] * 4) / x.meter[1];
          // an excerpt may open with an upbeat and stop in the middle of a bar
          const whole = x.excerpt ? read.bars!.slice(1, -1) : read.bars!;
          for (const b of whole) expect(b).toBe(full);
          for (const b of read.bars!) expect(b).toBeLessThanOrEqual(full);
        }
        for (const row of [tokens(x.rn), tokens(x.figs), x.words])
          if (row) expect(row.length).toBe(grid.onsets.length);
      });

      if (!x.excerpt) it(`${name}: no parallel or direct perfect intervals between moving voices`, () => {
        const bad: string[] = [];
        for (let i = 0; i < read.voices.length; i++)
          for (let j = i + 1; j < read.voices.length; j++)
            for (let c = 1; c < grid.onsets.length; c++) {
              const at = (v: number, k: number) => soundingAt(read.voices[v], grid.onsets[k]);
              const [p, q, r, s] = [at(i, c - 1), at(j, c - 1), at(i, c), at(j, c)];
              if (!p || !q || !r || !s || midiOf(p) === midiOf(r) || midiOf(q) === midiOf(s)) continue;
              const [was, is] = [mod12(midiOf(p) - midiOf(q)), mod12(midiOf(r) - midiOf(s))];
              if (is === was && (is === 0 || is === 7)) bad.push(`${read.names[i]}${read.names[j]} at ${c}`);
              const alone = read.voices.length === 2;
              if (alone && (is === 0 || is === 7) && midiOf(r) > midiOf(p) === midiOf(s) > midiOf(q)) bad.push(`direct at ${c}`);
            }
        if (WRONG.has(name)) expect(bad).not.toEqual([]);
        else expect(bad).toEqual([]);
      });

      if (!x.rn) continue;
      const labels = tokens(x.rn)!;
      const at = labels.flatMap((l, i) => (l ? [grid.onsets[i]] : []));
      const keys = [x.key, ...(x.to ?? [])].map((k) => findKey(...k));
      const specs = parseProgression(labels.filter(Boolean), keys);
      const chords = at.map((t, i) =>
        Object.fromEntries(
          read.names.map((v, vi) => [v, x.plain?.[v] ? note(words(x.plain[v]!)[i]) : soundingAt(read.voices[vi], t)!])
        )
      );

      it(`${name}: every chord is the chord its numeral says`, () => {
        chords.forEach((c, i) => {
          const tones = specs[i]!.tones.map(chroma);
          for (const p of Object.values(c)) if (p) expect(tones, `chord ${i + 1}`).toContain(chroma(p));
          if (!x.plain)
            for (const v of read.voices)
              for (const p of noteAt(v, at[i])?.more ?? []) expect(tones, `chord ${i + 1}`).toContain(chroma(p));
        });
      });

      if (read.names.length === VOICES.length && !x.excerpt)
        it(`${name}: follows the rules of its unit`, () => {
          const found = checkWriting(chords as SatbChord[], specs, { rules: rulesFor(unit), sequence: x.sequence });
          expect(errorsOf(found).map((v) => `${v.rule}: ${v.message}`)).toEqual([]);
        });
    }
  });
}
