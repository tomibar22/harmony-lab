/** The line as files: MusicXML for notation programs, MIDI for everything else. */

import { SpelledPitch, midiOf } from "../../workbook/pitch";
import { harmonyXml } from "../harmonizer/musicxml";
import { Home, homeKey } from "../solo/chart";
import { Hands, LEN, Place } from "../solo/hands";
import { Cell, isThird, startsOf } from "./cells";
import type { Sheet } from "./page";

const LETTERS = "CDEFGAB";
/** parts of a quarter: halves and thirds of it are whole numbers */
const DIV = 12;
const TYPES: Record<number, string> = { 4: "<type>whole</type>", 3: "<type>half</type><dot/>", 2: "<type>half</type>", 1.5: "<type>quarter</type><dot/>", 1: "<type>quarter</type>", 0.5: "<type>eighth</type>" };

export function toMusicXml(sheet: Sheet, places: Place[], home: Home, bpm: number, title = "Line"): string {
  const key = homeKey(home);
  const pitch = (q: SpelledPitch) => `<pitch><step>${LETTERS[q.letter]}</step>${q.alter ? `<alter>${q.alter}</alter>` : ""}<octave>${q.octave}</octave></pitch>`;
  const near = (a: number, b: number) => Math.abs(a - b) < 1e-4;
  const body = sheet.bars.map((_, k) => {
    const [from, to] = [4 * k, 4 * k + 4];
    const notes = sheet.notes.map((n, i) => ({ n, i, at: sheet.onsets[i] })).filter((x) => x.at >= from - 1e-6 && x.at < to - 1e-6).map(({ n, i, at }) => {
      const chord = places.find((p) => near(p.at, at));
      const before = !!sheet.notes[i - 1]?.tie;
      const third = isThird(n.dur);
      const inside = at - Math.floor(at + 1e-6);
      const tuplet = third && inside < 1e-4 ? `<tuplet type="start" bracket="yes"/>` : third && inside > 0.6 ? `<tuplet type="stop"/>` : "";
      const signs = (before ? `<tied type="stop"/>` : "") + (n.tie ? `<tied type="start"/>` : "") + tuplet;
      return `${chord ? harmonyXml(chord.sym) : ""}<note>${n.p ? pitch(n.p) : "<rest/>"}<duration>${Math.round(n.dur * DIV)}</duration>${before ? `<tie type="stop"/>` : ""}${n.tie ? `<tie type="start"/>` : ""}<voice>1</voice>${third ? `<type>eighth</type><time-modification><actual-notes>3</actual-notes><normal-notes>2</normal-notes></time-modification>` : TYPES[n.dur]}${signs ? `<notations>${signs}</notations>` : ""}</note>`;
    }).join("");
    const head = k ? "" : `<attributes><divisions>${DIV}</divisions><key><fifths>${home.sharps}</fifths><mode>${key.mode}</mode></key><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes><direction placement="above"><direction-type><words>Swing</words></direction-type><sound tempo="${bpm}"/></direction>`;
    return `<measure number="${k + 1}">${head}${notes}${k === sheet.bars.length - 1 ? `<barline location="right"><bar-style>light-heavy</bar-style></barline>` : ""}</measure>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">
<score-partwise version="4.0">
<work><work-title>${title}</work-title></work>
<part-list><score-part id="P1"><part-name>Solo</part-name></score-part></part-list>
<part id="P1">
${body.join("\n")}
</part>
</score-partwise>
`;
}

/** Three tracks in even eighths: the line, the left hand and the bass. */
export function toMidi(cells: Cell[], band: Hands, home: Home, bpm: number): Uint8Array {
  const TICKS = 480;
  const be = (n: number, size: number) => Array.from({ length: size }, (_, i) => (n >> (8 * (size - 1 - i))) & 255);
  const vlq = (n: number): number[] => { const out = [n & 127]; for (let x = n >> 7; x > 0; x >>= 7) out.unshift((x & 127) | 128); return out; };
  const track = (data: number[]) => [0x4d, 0x54, 0x72, 0x6b, ...be(data.length + 4, 4), ...data, 0, 0xff, 0x2f, 0];
  const part = (notes: { ps: SpelledPitch[]; at: number; dur: number }[], channel: number, vel: number) => {
    const events = notes.flatMap((n) => n.ps.flatMap((q) => [
      { t: Math.round(n.at * TICKS), on: 1, bytes: [0x90 | channel, midiOf(q), vel] },
      { t: Math.round((n.at + n.dur) * TICKS), on: 0, bytes: [0x80 | channel, midiOf(q), 0] },
    ])).sort((a, b) => a.t - b.t || a.on - b.on);
    let now = 0;
    return track(events.flatMap((e) => { const d = [...vlq(e.t - now), ...e.bytes]; now = e.t; return d; }));
  };
  const starts = startsOf(cells);
  let t = 0;
  const bass = band.cells.map((c) => { const at = t; t += LEN[c.v]; return { ps: c.ps, at, dur: LEN[c.v] }; });
  const head = track([0, 0xff, 0x51, 3, ...be(Math.round(60000000 / bpm), 3), 0, 0xff, 0x58, 4, 4, 2, 24, 8, 0, 0xff, 0x59, 2, home.sharps < 0 ? 256 + home.sharps : home.sharps, home.mode === "minor" ? 1 : 0]);
  const tracks = [part(cells.flatMap((c, i) => (c.p ? [{ ps: [c.p], at: starts[i], dur: c.dur }] : [])), 0, 100), part(band.places.map((p, i) => ({ ps: band.voiced[i].ps, at: p.at, dur: p.beats })), 1, 56), part(bass, 2, 72)];
  return new Uint8Array([0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 1, ...be(1 + tracks.length, 2), ...be(TICKS, 2), ...head, ...tracks.flat()]);
}
