/** The piece as files: MusicXML for notation programs, MIDI for everything else. */

import { SpelledPitch, midiOf } from "../../workbook/pitch";
import { Q, barOf } from "../counterpoint/score";
import { harmonyXml } from "../harmonizer/musicxml";
import { Piece, sing } from "./compose";
import { Struck } from "./hands";
import { Sheet, loudAt } from "./page";
import { Role } from "./plan";

const LETTERS = "CDEFGAB";
const TYPES: Record<number, string> = {
  4: "<type>whole</type>", 3: "<type>half</type><dot/>", 2: "<type>half</type>", 1.5: "<type>quarter</type><dot/>",
  1: "<type>quarter</type>", 0.75: "<type>eighth</type><dot/>", 0.5: "<type>eighth</type>", 0.25: "<type>16th</type>",
};
const SIGNS: Record<Role, string> = { open: "p", answer: "mp", grow: "mf", fall: "f", close: "mp" };

export function toMusicXml(p: Piece, sheet: Sheet, title: string, bpm: number): string {
  const { home, meter } = p.ask;
  const two = sheet.voices.length > 1;
  const pitch = (q: SpelledPitch) => `<pitch><step>${LETTERS[q.letter]}</step>${q.alter ? `<alter>${q.alter}</alter>` : ""}<octave>${q.octave}</octave></pitch>`;
  const lines = sheet.voices.map((v, voice) => {
    let t = 0;
    return v.notes.map((n, k) => {
      const at = t;
      t += n.dur;
      const from = !!v.notes[k - 1]?.tie;
      const ties = (from ? `<tie type="stop"/>` : "") + (n.tie ? `<tie type="start"/>` : "");
      const tied = (from ? `<tied type="stop"/>` : "") + (n.tie ? `<tied type="start"/>` : "");
      const one = (body: string, chord: boolean) =>
        `<note>${chord ? "<chord/>" : ""}${body}<duration>${n.dur * Q}</duration>${ties}<voice>${voice + 1}</voice>${TYPES[n.dur]}${two ? `<staff>${v.staff + 1}</staff>` : ""}${tied ? `<notations>${tied}</notations>` : ""}</note>`;
      return { at, text: n.p ? [n.p, ...(n.more ?? [])].map((q, i) => one(pitch(q), i > 0)).join("") : one("<rest/>", false) };
    });
  });
  const full = barOf(meter) / Q;
  // a mode is written by its signature; only major and minor have a name of their own in the file
  const mode = home.scale === "melodic" ? "minor" : home.steps || home.scale === "chromatic" ? "major" : home.scale;
  let start = 0;
  const body = sheet.bars.map((len, k) => {
    const [from, to] = [start, start + len];
    start = to;
    const bar = k - (sheet.pre ? 1 : 0);
    const phrase = p.phrases.find((f) => f.from === Math.max(0, bar));
    const loud = phrase && (k === 0 || bar > 0) ? `<direction placement="below"><direction-type><dynamics><${SIGNS[phrase.role]}/></dynamics></direction-type>${two ? "<staff>1</staff>" : ""}</direction>` : "";
    const head = k
      ? ""
      : `<attributes><divisions>${Q}</divisions><key><fifths>${home.sharps}</fifths><mode>${mode}</mode></key><time><beats>${meter[0]}</beats><beat-type>${meter[1]}</beat-type></time>${two ? "<staves>2</staves>" : ""}<clef${two ? ' number="1"' : ""}><sign>G</sign><line>2</line></clef>${two ? '<clef number="2"><sign>F</sign><line>4</line></clef>' : ""}</attributes><direction placement="above"><direction-type><metronome><beat-unit>quarter</beat-unit><per-minute>${bpm}</per-minute></metronome></direction-type><sound tempo="${bpm}"/></direction>`;
    const symbol = sheet.symbols && bar >= 0 && (bar === 0 || sheet.symbols[bar] !== sheet.symbols[bar - 1]) ? harmonyXml(sheet.symbols[bar]) : "";
    const parts = lines.map((l) => l.filter((n) => n.at >= from - 1e-6 && n.at < to - 1e-6).map((n) => n.text).join(""));
    const close = k === sheet.bars.length - 1 ? `<barline location="right"><bar-style>light-heavy</bar-style></barline>` : "";
    return `<measure number="${sheet.pre ? k : k + 1}"${len < full ? ' implicit="yes"' : ""}>${head}${loud}${symbol}${parts.join(`<backup><duration>${len * Q}</duration></backup>`)}${close}</measure>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">
<score-partwise version="4.0">
<work><work-title>${title}</work-title></work>
<part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list>
<part id="P1">
${body.join("\n")}
</part>
</score-partwise>
`;
}

/** Two tracks, with the swell and the fall of the performance in the strength of the notes. */
export function toMidi(p: Piece, hand: Struck[], bpm: number): Uint8Array {
  const TICKS = 480;
  const { home, meter } = p.ask;
  const pre = p.cells[0].shape.pre;
  const vlq = (n: number): number[] => {
    const out = [n & 127];
    for (let x = n >> 7; x > 0; x >>= 7) out.unshift((x & 127) | 128);
    return out;
  };
  const be = (n: number, size: number) => Array.from({ length: size }, (_, i) => (n >> (8 * (size - 1 - i))) & 255);
  const track = (data: number[]) => [0x4d, 0x54, 0x72, 0x6b, ...be(data.length + 4, 4), ...data, 0, 0xff, 0x2f, 0];
  const head = track([
    0, 0xff, 0x51, 3, ...be(Math.round(60000000 / bpm), 3),
    0, 0xff, 0x58, 4, meter[0], Math.log2(meter[1]), 24, 8,
    0, 0xff, 0x59, 2, home.sharps < 0 ? 256 + home.sharps : home.sharps, home.scale === "minor" || home.scale === "melodic" ? 1 : 0,
  ]);
  const staff = (notes: { ps: SpelledPitch[]; at: number; dur: number }[], channel: number, soft: number) => {
    const events = notes.flatMap((n) => n.ps.flatMap((q) => [
      { t: ((n.at + pre) * TICKS) / Q, bytes: [0x90 | channel, midiOf(q), Math.round(127 * loudAt(p, n.at) * soft)], on: 1 },
      { t: ((n.at + n.dur + pre) * TICKS) / Q, bytes: [0x80 | channel, midiOf(q), 0], on: 0 },
    ])).sort((a, b) => a.t - b.t || a.on - b.on);
    let now = 0;
    return track(events.flatMap((e) => { const d = [...vlq(e.t - now), ...e.bytes]; now = e.t; return d; }));
  };
  const tracks = [staff(sing(p).map((n) => ({ ps: [n.p], at: n.at, dur: n.dur })), 0, 1), ...(hand.length ? [staff(hand, 1, 0.65)] : [])];
  return new Uint8Array([0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 1, ...be(1 + tracks.length, 2), ...be(TICKS, 2), ...head, ...tracks.flat()]);
}
