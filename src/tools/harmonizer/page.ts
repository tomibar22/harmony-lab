/** From sounding notes to a written page: notes cut at the barlines and tied,
 *  columns that know their chord, and the figures of the suspensions. */

import { CellTone, PNote, PVoice, gridOf } from "../../components/Passage";
import { VOICES, VoiceName } from "../../engine/voiceLeading";
import { SpelledPitch, midiOf } from "../../workbook/pitch";
import { VOICE_STAFF } from "../../workbook/passage";
import { Decorated, Note } from "./ornament";
import { Timed, pieces } from "./time";

export type Page = {
  voices: PVoice[];
  bars: number[];
  onsets: number[];
  /** the chord each column belongs to, and the first column of each chord */
  slotOf: number[];
  colOf: number[];
  /** ornaments in colour: [voice][note] */
  tones: (CellTone | null)[][];
  figures?: (string[] | null)[];
};

/** Held skeleton notes become one long note before the bars cut them again. */
function joined(line: Note[], whole: boolean): (Note & { tie?: boolean })[] {
  const out: Note[] = [];
  for (const n of line) {
    const last = out[out.length - 1];
    if (whole && last?.tie && midiOf(last.p) === midiOf(n.p)) out[out.length - 1] = { ...last, dur: last.dur + n.dur, tie: n.tie };
    else out.push({ ...n });
  }
  return out;
}

export function layOut(d: Decorated, time: Timed, given: VoiceName): Page {
  const tones: (CellTone | null)[][] = [];
  const voices = VOICES.map((v): PVoice => {
    const notes: PNote[] = [];
    const tint: (CellTone | null)[] = [];
    for (const n of joined(d.voices[v], v === given)) {
      const cut = pieces(n.at, n.dur, time.meter, time.upbeat);
      cut.forEach((dur, k) => {
        notes.push({ p: n.p, dur, tie: k < cut.length - 1 || n.tie });
        tint.push(v !== given && n.kind ? "ok" : null);
      });
    }
    tones.push(tint);
    return { ...VOICE_STAFF[v], notes };
  });
  const { onsets } = gridOf(voices, time.bars);
  const slotOf = onsets.map((t) => time.slots.reduce((at, s, i) => (s.start <= t + 1e-6 ? i : at), 0));
  const colOf = time.slots.map((s) => onsets.findIndex((t) => Math.abs(t - s.start) < 1e-6));

  const late = d.figures.filter((f) => f.kind === "suspension");
  let figures: (string[] | null)[] | undefined;
  if (late.length) {
    figures = onsets.map(() => null);
    const put = (col: number, digit: string) => {
      figures![col] = [...(figures![col] ?? []), digit].sort((a, b) => Number(b) - Number(a));
    };
    for (const f of late) {
      const [from, to] = f.figure!.split("–");
      const line = d.voices[f.voice].filter((n) => n.slot === f.slot);
      put(colOf[f.slot], from);
      put(onsets.findIndex((t) => Math.abs(t - line[1].at) < 1e-6), to);
    }
  }
  return { voices, bars: time.bars, onsets, slotOf, colOf, tones, figures };
}

/* ---- the given line on its own, while it is being written ---- */

export type Written = {
  notes: (SpelledPitch | null)[];
  durs: number[];
  ties: boolean[];
  /** the note of the line each written piece belongs to */
  owner: number[];
  /** the first piece of every note */
  first: number[];
  bars: number[];
};

export function writeLine(cells: (SpelledPitch | null)[], durs: number[], meter: [number, number], upbeat: number, bars: (total: number) => number[]): Written {
  const out: Written = { notes: [], durs: [], ties: [], owner: [], first: [], bars: [] };
  let t = 0;
  cells.forEach((p, i) => {
    out.first.push(out.notes.length);
    const cut = pieces(t, durs[i], meter, upbeat);
    cut.forEach((d, k) => {
      out.notes.push(p);
      out.durs.push(d);
      out.ties.push(!!p && k < cut.length - 1);
      out.owner.push(i);
    });
    t += durs[i];
  });
  out.bars = bars(t);
  return out;
}
