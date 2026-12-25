/** Moving from one kind of harmony to another. No UI here. */

import { SpelledPitch, midiOf } from "../../workbook/pitch";
import { note, noteText } from "../../workbook/notes";
import type { Music } from "./music";
import { mod12 } from "./sonority";

export type Door = { from: string; to: string; music: Music; says: string };

const door = (from: string, to: string, s: string, b: string, says: string): Door => ({ from, to, says, music: { meter: [4, 4], bpm: 60, s, b, words: ["", "הדלת", "", ""] } });
const TRIAD = "משולש", SEVENTH = "ספטאקורד", NINTH = "נונאקורד", FOURTHS = "קוורטות", SECONDS = "סקונדות";
export const DOOR_FROM = [TRIAD, SEVENTH, NINTH];
export const DOOR_TO = [FOURTHS, SECONDS];

/** A chord, the same material laid so that the new interval shows, and two chords of the new kind. */
export const DOORS: Door[] = [
  door(TRIAD, FOURTHS, "h G4+C5+E5 G4+C5 | F4+Bb4 G4+C5", "h C3 G2+C3 | G2+C3 A2+D3", "הקווינטה דו–סול התהפכה לקוורטה סול–דו, והטרצה יצאה. על הקוורטה הזאת בונים הלאה."),
  door(TRIAD, SECONDS, "h G4+C5+E5 C4+D4+E4+G4 | C4+D4+E4 D4+E4+F4", "h C3 C3 | C3 D3", "במשולש אין סקונדה. צליל אחד מוסף, רה, נכנס בין דו למי, ומכאן הכול נצמד."),
  door(SEVENTH, FOURTHS, "h F4+A4+C5 C4+F4 | G4+C5 D4+G4", "h D3 A2+D3 | A2+D3 E3+A3", "הקווינטות רה–לה ופה–דו התהפכו לשתי קוורטות. אותו ספטאקורד, סידור אחר."),
  door(SEVENTH, SECONDS, "h F4+A4+C5 C4+D4+F4 | C4+D4+E4 D4+E4+F#4", "h D3 A2 | D3 E3", "הספטימה רה–דו התהפכה לסקונדה דו–רה. היא נשארת, וסביבה מצטופפים."),
  door(NINTH, FOURTHS, "h F4+A4+C5+E5 D4+F4+C5 | D4+G4+C5 C4+F4+Bb4", "h D3 E3+A3 | E3+A3 D3+G3", "הקווינטות רה–לה ולה–מי התהפכו, ויצאה ערימה: מי, לה, רה. ממנה ממשיכים לטפס."),
  door(NINTH, SECONDS, "h F4+A4+C5+E5 C4+D4+E4+F4 | C4+D4+E4+F4 D4+E4+F#4+G4", "h D3 A2 | C3 D3", "הספטימה והנונה נכנסו לתוך אוקטבה אחת. דו, רה, מי ופה עומדים זה ליד זה."),
];
export const doorOf = (from: number, to: number) => DOORS.find((d) => d.from === DOOR_FROM[from] && d.to === DOOR_TO[to])!;

export const WORLDS = ["משולשים", "קוורטות", "סקונדות", "פוליאקורדים", "אוניסון"] as const;
export type World = 0 | 1 | 2 | 3 | 4;
/** three short phrases of one tune */
const TUNE = [["E5", "G5", "A5", "D5"], ["C5", "D5", "G5", "E5"], ["A5", "G5", "E5"]];
/** a plain triad for every note of the tune, bass first */
const PLAIN: Record<string, [string, string]> = { E: ["C3", "G4+C5"], G: ["E3", "B4+E5"], A: ["F2", "C5+F5"], D: ["G2", "G4+B4"], C: ["A2", "E4+A4"] };

/** the note so many letters and semitones below */
function below(p: SpelledPitch, letters: number, semis: number): SpelledPitch {
  const dia = p.octave * 7 + p.letter - letters;
  const plain = { letter: mod(dia, 7), alter: 0, octave: Math.floor(dia / 7) };
  return { ...plain, alter: midiOf(p) - semis - midiOf(plain) };
}
const mod = (x: number, n: number) => ((x % n) + n) % n;

/** One note of the tune in one kind of harmony: [upper hand, lower hand], low to high. */
export function dress(name: string, w: World): [string, string] {
  const p = note(name);
  const text = (xs: SpelledPitch[]) => [...xs].sort((a, b) => midiOf(a) - midiOf(b)).map(noteText).join("+");
  switch (w) {
    case 0: return [`${PLAIN[name[0]][1]}+${name}`, PLAIN[name[0]][0]];
    case 1: return [text([p, below(p, 3, 5), below(p, 6, 10)]), text([below(p, 16, 27), below(p, 19, 32)])];
    case 2: {
      const under = [1, 2].map((k) => { const dia = p.octave * 7 + p.letter - k; return { letter: mod(dia, 7), alter: 0, octave: Math.floor(dia / 7) }; });
      return [text([p, ...under]), noteText({ ...under[1], octave: 3 })];
    }
    case 3: {
      const root = below(p, 4, 7);
      let low = below(root, 1, 2); // the lower triad stands a whole tone under the upper one
      while (midiOf(low) > 54) low = { ...low, octave: low.octave - 1 };
      return [text([root, below(p, 2, 3), p]), text([low, below(low, -2, -4), below(low, -4, -7)])];
    }
    case 4: return [name, noteText({ ...p, octave: p.octave - 2 })];
  }
}

/** The tune, every phrase in a world of its own. */
export function worldsMusic(worlds: World[]): Music {
  const hand = (h: 0 | 1) => TUNE.map((bar, i) => bar.map((n, k) => `${bar.length === 3 && k === 2 ? "h" : "q"} ${dress(n, worlds[i])[h]}`).join(" ")).join(" | ");
  return { meter: [4, 4], bpm: 69, s: hand(0), b: hand(1), brackets: TUNE.map((bar, i) => ({ from: i * 4, to: i * 4 + bar.length - 1, text: WORLDS[worlds[i]] })) };
}

/** What both sides of a seam have in common, as pitch classes. */
export function seam(i: number, worlds: World[]): number[] {
  const pcs = (n: string, w: World) => dress(n, w).join("+").split("+").map((t) => mod12(midiOf(note(t))));
  const next = pcs(TUNE[i + 1][0], worlds[i + 1]);
  return [...new Set(pcs(TUNE[i][TUNE[i].length - 1], worlds[i]))].filter((x) => next.includes(x));
}
