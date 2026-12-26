/** The page and its sound, from one choice of progression, key, left hand and right hand. No UI here. */

import type { SeqEvent } from "../../engine/audio";
import { readVoice } from "../../components/examples";
import { Music, groove, readMusic } from "../../twentieth/engine/music";
import { note, noteText } from "../../workbook/notes";
import { midiOf } from "../../workbook/pitch";
import { Bar, Home, carry, chartText } from "./chart";
import { Cell, Hands, LEN, Start, StyleId, placesOf, play, written } from "./hands";
import { comped, held, sing } from "./line";

export type Style = { id: StyleId; name: string; say: string; bpm: number; swing?: true; click?: true; /** the pedal joins what belongs to one chord */ pedal?: true; variants?: string[]; why: string };
export const STYLES: Style[] = [
  { id: "ballad", name: "שורש ואקורד", bpm: 66, pedal: true, variants: ["שורש ואז אקורד", "אקורד ואז שורש", "מתחלף"], say: "שורש נמוך, קפיצה, ואקורד בלי שורש ליד דו האמצעי. זה הבסיס של כל השאר.", why: "היד זזה מהר מהעין. תרגלו את הקפיצה בלי להסתכל, והדוושה תחבר." },
  { id: "fifths", name: "עם קווינטה", bpm: 58, pedal: true, say: "השורש מקבל קווינטה מתחתיו של האקורד, והפסנתר נפתח. לבלדות איטיות.", why: "רק קווינטה זכה. מתחת לאקורד מוקטן או חצי מוקטן השורש נשאר לבד, כי קווינטה מוקטנת בעומק נשמעת עכורה." },
  { id: "harp", name: "ארפג׳ים", bpm: 66, pedal: true, variants: ["עולה ויורד", "עולה ונשאר"], say: "שורש, קווינטה, 9, טרצה וספטימה. רחב למטה וצפוף למעלה, כמו נבל.", why: "באזור הנמוך אין מרווח קטן מטריטון. הטרצה מחכה לאוקטבה הבאה, ולכן הכול צלול." },
  { id: "twelve", name: "12/8", bpm: 58, pedal: true, swing: true, say: "כל פעמה מתחלקת לשלוש, והאקורד חוזר בשקט מעל הבס. בלדה עם דופק של בלוז.", why: "השקט הוא העניין: הבס נשמע, והאקורדים כמעט רק נושמים." },
  { id: "stride", name: "סטרייד", bpm: 116, swing: true, click: true, variants: ["שורש וקווינטה", "בס ששר"], say: "בס, אקורד, בס, אקורד. יד אחת מנגנת גם את הקונטרבס וגם את הגיטרה.", why: "הבס על 1 ו־3 הוא קול בפני עצמו. ב״בס ששר״ הצליל השלישי כבר מוביל אל השורש הבא." },
  { id: "bounce", name: "באונס", bpm: 132, swing: true, click: true, variants: ["עם שורש", "בלי שורש"], say: "האקורד מקדים את הפעמה בחצי, ונשאר. סינקופה ביד שמאל, בלי לכסות את הימנית.", why: "סינקופה נשמעת רק ליד משהו ישר. לכן התיבות מתחלפות, ולא כל אקורד מקדים." },
  { id: "walking", name: "בס הולך", bpm: 132, swing: true, click: true, variants: ["רבעים", "עם דחיפה"], say: "צליל לכל פעמה, בדרך משורש לשורש. את האקורד מספרת יד ימין, ב־3 וב־7.", why: "הפעמה הראשונה אומרת איפה אנחנו, והאחרונה לאן הולכים: חצי טון או טון לפני השורש הבא." },
];
export const styleOf = (id: string) => STYLES.find((s) => s.id === id);

export type Right = "tune" | "line" | "guides" | "none";
export const RIGHT_HE: Record<Right, string> = { tune: "המנגינה", line: "שורה מומצאת", guides: "רק 3 ו־7", none: "פנוי לכם" };

export type Wish = { bars: Bar[]; home: Home; style: StyleId; variant: number; start: Start; right: Right; seed: number; /** a tune and the key it is written in */ tune?: { text: string; home: Home } };
export type Page = { music: Music; hands: Hands; /** which thing of the left hand begins at every column, and which one sounds in it */ cellAt: number[]; begins: boolean[]; /** the place in the progression of every column */ placeAt: number[]; total: number };

const NAME = /[A-G](?:##?|bb?)?\d/g;
/** A tune in another key, in the octave where it stands clear of the left hand. */
export function moveTune(text: string, from: Home, to: Home): string {
  const all = text.match(NAME)!.map((x) => midiOf(carry(note(x), from, to)));
  const [low, high] = [Math.min(...all), Math.max(...all)];
  const up = low < 62 ? 1 : high > 84 && low >= 74 ? -1 : 0;
  return text.replace(NAME, (x) => { const p = carry(note(x), from, to); return noteText({ ...p, octave: p.octave + up }); });
}

export function pageOf(w: Wish): Page {
  const style = styleOf(w.style)!;
  const tune = w.right === "tune" && w.tune ? moveTune(w.tune.text, w.tune.home, w.home) : null;
  const places = placesOf(w.bars);
  let roof: number[] | undefined;
  if (tune) {
    let t = 0;
    const sung = readVoice(tune).notes.map((n) => { const at = t; t += n.dur; return { at, end: t, m: n.p ? midiOf(n.p) : 99 }; });
    roof = places.map((p) => Math.min(99, ...sung.filter((n) => n.at < p.at + p.beats - 1e-6 && n.end > p.at + 1e-6).map((n) => n.m)));
  }
  const hands = play(w.bars, w.home, w.style, w.variant, w.start, roof);
  const walking = w.style === "walking";
  const s = tune ?? (w.right === "line" || w.right === "tune" ? sing(hands, w.home, w.seed, !style.swing || w.style === "twelve").text : w.right === "guides" ? comped(places) : undefined);
  const music: Music = {
    meter: [4, 4], sig: w.home.sharps, b: written(hands.cells), changes: chartText(w.bars), bpm: style.bpm,
    ...(s && { s }),
    // a walking bass says one note at a time: the right hand holds what the chord is
    ...(walking && s && w.right !== "guides" && { a: held(places) }),
  };
  const r = readMusic(music);
  const b = r.names.indexOf("b");
  let t = 0;
  const starts = hands.cells.map((c) => { const at = t; t += LEN[c.v]; return at; });
  const cellAt = r.onsets.map((o) => { let k = 0; while (k + 1 < starts.length && starts[k + 1] <= o + 1e-6) k++; return k; });
  const begins = r.onsets.map((_, c) => r.cols[b].includes(c));
  const placeAt = r.onsets.map((o) => { let k = 0; while (k + 1 < places.length && places[k + 1].at <= o + 1e-6) k++; return k; });
  return { music, hands, cellAt, begins, placeAt, total: 4 * w.bars.length };
}

/** The column where each chord is first heard: its symbol is written there in a file, beside a note and not beside a rest. */
export function heardAt(p: Page): number[] {
  const r = readMusic(p.music);
  return p.hands.places.map((_, i) => r.onsets.findIndex((_, c) => p.placeAt[c] === i && r.voices.some((v, k) => r.cols[k].some((x, n) => x === c && v.notes[n].p))));
}

/* ---------------- the sound ---------------- */

export type Heard = { left: boolean; right: boolean };
const EVEN = 1000;
/** Which page of a performance a moment belongs to, and the column in it. */
export const unpack = (idx: number) => ({ page: Math.floor(idx / EVEN), col: idx % EVEN });

const LOUD: Record<Cell["what"], number> = { root: 0.66, fifth: 0.58, low: 0.62, tone: 0.62, scale: 0.58, approach: 0.62, again: 0.4, harp: 0.46, chord: 0.6, rest: 0 };
/** Pages one after the other without a breath between them, and a bar counted in before the first. */
export function soundOf(pages: Page[], style: Style, heard: Heard, o: { count?: boolean; click?: boolean } = {}): SeqEvent[] {
  const out: SeqEvent[] = [];
  let from = 0;
  pages.forEach((p, k) => {
    const r = readMusic(p.music);
    r.onsets.forEach((t, c) => out.push({ midi: [], time: from + t, dur: 0.1, idx: k * EVEN + c }));
    if (heard.left) {
      let t = 0;
      p.hands.cells.forEach((c, i) => {
        const at = t;
        t += LEN[c.v];
        if (!c.ps.length || p.hands.cells[i - 1]?.tie) return;
        const place = p.hands.places[c.place];
        const end = style.pedal ? place.at + place.beats : t + (c.tie ? LEN[p.hands.cells[i + 1].v] : 0);
        // a chord off the beat in stride is short, as a guitar would play it
        const dur = !style.pedal && c.what === "chord" && !c.tie && LEN[c.v] === 1 ? 0.7 : end - at;
        const quiet = style.id === "twelve" && c.what === "chord" && LEN[c.v] < 1 ? 0.62 : 1;
        out.push({ midi: c.ps.map(midiOf), time: from + at, dur, vel: LOUD[c.what] * quiet });
      });
    }
    if (heard.right) {
      r.names.forEach((name, v) => {
        if (name === "b") return;
        let t = 0;
        const notes = r.voices[v].notes;
        notes.forEach((n, i) => {
          const at = t;
          t += n.dur;
          if (!n.p || notes[i - 1]?.tie) return;
          const ps = [...(n.more ?? []), n.p].map(midiOf);
          out.push({ midi: ps.length > 1 ? ps : ps[0], time: from + at, dur: n.dur + (n.tie ? notes[i + 1].dur : 0), vel: name === "a" ? 0.42 : ps.length > 1 ? 0.62 : 0.76 });
        });
      });
    }
    from += p.total;
  });
  return groove(out, { bar: 4, total: from, lead: 0, swing: style.swing, click: o.click ?? style.click, count: o.count ?? true });
}
