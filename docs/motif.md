# The motif workshop (`#/tool/motif`)

Three to six notes go in, a whole piece comes out. Everything lives in `src/tools/motif/`.

| File | What it holds |
| --- | --- |
| `motif.ts` | Scales, the motif, and its family of eleven forms. A form that repeats an earlier one is reported as missing, with the reason. |
| `plan.ts` | Fibonacci lengths (8, 13, 21, 34 bars), phrases, the climax bar, and the harmony: tonal, modal, or along the axes in the chromatic language. |
| `compose.ts` | A beam search that lays forms of the motif one after another, and the changes made by hand (`others`, `put`, `nudge`, `again`). |
| `hands.ts` | The left hand: chords, broken chords, or a voice that answers with the motif. It is computed from the piece, so it can change at any time. |
| `page.ts` | The two staves, the captions, and the performance (it grows to the climax and slows at the end). |
| `explain.ts` | Every word that describes a form, a place or a piece. |
| `files.ts` | MusicXML and MIDI. |
| `jobs.ts`, `worker.ts` | Composing beside the page. |
| `Workshop.tsx`, `Bench.tsx`, `FormMap.tsx` | The page. |

## What is always true

- The motif opens the piece exactly as it was written; only its last note may be held or shortened.
- Every other place is a form of the motif, one held note, or the home note at the end.
- The highest note of the piece comes once, on the first beat of the climax bar: 5 of 8, 8 of 13, 13 of 21, 21 of 34.
- The left hand never touches the melody.
- Titles are given by what a piece really contains.

After a change by hand the first three may no longer hold; the page then says that the climax has moved.

## Time and pitch

Time is counted in sixteenths from the first barline, so an upbeat is negative. Pitch is counted in steps of the
scale, or in semitones in the chromatic language; the same arithmetic serves both.

## Checking

    npx vitest run src/tools/motif
    npx vite --port 5176
    node scripts/try-motif.cjs [--phone] [--dark] [--out DIR]
