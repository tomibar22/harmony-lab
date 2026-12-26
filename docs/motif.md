# The motif workshop (`#/tool/motif`)

Three to six notes go in, a whole piece comes out. Everything lives in `src/tools/motif/`.

| File | What it holds |
| --- | --- |
| `motif.ts` | Scales, the motif, and its family of eleven forms. A form that repeats an earlier one is reported as missing, with the reason. |
| `plan.ts` | Fibonacci lengths (8, 13, 21, 34 bars), phrases, the climax bar, and the harmony: tonal, modal, or along the axes in the chromatic language. |
| `blues.ts` | The harmony of jazz: the twelve bars of a blues for every scale, and the chords that live inside the blues, melodic minor and diminished scales. |
| `compose.ts` | A beam search that lays forms of the motif one after another, and the changes made by hand (`others`, `put`, `nudge`, `again`). |
| `hands.ts` | The left hand: chords, broken chords, a voice that answers with the motif, or a trio (a left hand without roots and a walking bass). It is computed from the piece, so it can change at any time. |
| `page.ts` | The two staves, the captions, and the performance (it grows to the climax and slows at the end; in swing the time is steady, with a bar counted in and the foot on two and four). |
| `explain.ts` | Every word that describes a form, a place or a piece. |
| `files.ts` | MusicXML and MIDI. |
| `jobs.ts`, `worker.ts` | Composing beside the page. |
| `Workshop.tsx`, `Bench.tsx`, `FormMap.tsx` | The page. |

## What is always true

- The motif opens the piece exactly as it was written; only its last note may be held or shortened.
- Every other place is a form of the motif, one held note, or the home note at the end.
- The highest note of the piece comes once, on the first beat of the climax bar: 5 of 8, 8 of 13, 13 of 21, 21 of 34; in a blues, the first beat of bar 9.
- The left hand never touches the melody.
- Titles are given by what a piece really contains.

After a change by hand the first three may no longer hold; the page then says that the climax has moved.

## The blues

Twelve bars, three lines of four. The first line is composed like any other opening; the second is the first one again
(all of it, or its first two bars) over the fourth chord; the third answers, and opens with the highest note.

When the motif moves with the chords, a chord carries a `frame`: the same scale from its own root (`moveHome`). A form is
read in the frame of the chord under which it begins, so the same `shift` over F7 and over B♭7 is the same music a fourth
apart. In the darker scales only the fourth chord has a frame, and in the melodic minor and chromatic languages none has:
there one scale holds all the chords, or the motif keeps its exact intervals by itself.

## Time and pitch

Time is counted in sixteenths from the first barline, so an upbeat is negative. Pitch is counted in steps of the
scale, or in semitones in the chromatic language; the same arithmetic serves both. Scales that do not have one note to
each letter (blues, pentatonic, diminished) count their own steps from the tonic (`Home.steps`).

## Checking

    npx vitest run src/tools/motif
    npx vite --port 5176
    node scripts/try-motif.cjs [--phone] [--dark] [--out DIR]
