/** Chords of this book, spelled: piles of any intervals, and the family of the major-minor chord. */

import { Greek, ROW, greekNotes } from "../../twentieth/engine/greek";
import type { Music } from "../../twentieth/engine/music";
import { spellMidi } from "../../twentieth/engine/rows";
import { noteText } from "../../workbook/notes";
import { SpelledPitch, diaOf, midiOf, pitchFromDia } from "../../workbook/pitch";

/** How many letters an interval of so many semitones takes. */
const LETTERS = [0, 1, 1, 2, 2, 3, 3, 4, 5, 5, 6, 6, 7, 8];

const spelled = (root: SpelledPitch, semis: number, letters: number): SpelledPitch => {
  const p = pitchFromDia(diaOf(root) + letters, 0);
  const alter = midiOf(root) + semis - midiOf(p);
  return Math.abs(alter) > 1 ? spellMidi(midiOf(root) + semis, alter < 0) : { ...p, alter };
};

/** A pile of steps over a note, each one spelled from the note below it. */
export const pile = (root: SpelledPitch, steps: number[]): SpelledPitch[] =>
  steps.reduce<SpelledPitch[]>((out, s) => [...out, spelled(out[out.length - 1], s, LETTERS[s])], [root]);

const ROW_LETTERS = [0, 2, 4, 6, 7, 9, 10, 12];
/** A chord of the family over a root, low to high. */
export const greekOn = (root: SpelledPitch, g: Greek): SpelledPitch[] => greekNotes(g).map((s) => spelled(root, s, ROW_LETTERS[ROW.indexOf(s)]));

/** A chord as a line that goes up and then as one sonority. */
export const riseAndRest = (notes: SpelledPitch[], bpm = 92): Music => ({ s: `q ${notes.map(noteText).join(" ")} w ${notes.map(noteText).join("+")}`, bpm });
