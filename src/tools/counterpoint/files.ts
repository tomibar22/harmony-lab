/** The finished music as files: MusicXML for notation programs, MIDI for everything else. */

import { SpelledPitch, midiOf } from "../../workbook/pitch";
import { layOut } from "./page";
import { Q, Score } from "./score";

const LETTERS = "CDEFGAB";
const TYPES: Record<number, string> = {
  4: "<type>whole</type>", 3: "<type>half</type><dot/>", 2: "<type>half</type>", 1.5: "<type>quarter</type><dot/>",
  1: "<type>quarter</type>", 0.75: "<type>eighth</type><dot/>", 0.5: "<type>eighth</type>", 0.25: "<type>16th</type>",
};
const xml = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Every voice is a part of its own, so that it can be printed or arranged by itself. */
export function toMusicXml(s: Score, names: string[], title: string, bpm: number): string {
  const page = layOut(s);
  const pitch = (p: SpelledPitch) => `<pitch><step>${LETTERS[p.letter]}</step>${p.alter ? `<alter>${p.alter}</alter>` : ""}<octave>${p.octave}</octave></pitch>`;
  const full = (s.meter[0] * 4) / s.meter[1];
  const parts = page.voices.map((v, vi) => {
    const clef = page.clefs[v.staff] === "treble" ? "<sign>G</sign><line>2</line>" : "<sign>F</sign><line>4</line>";
    let t = 0;
    const notes = v.notes.map((n, k) => {
      const at = t;
      t += n.dur;
      const from = !!v.notes[k - 1]?.tie;
      const ties = (from ? `<tie type="stop"/>` : "") + (n.tie ? `<tie type="start"/>` : "");
      const tied = (from ? `<tied type="stop"/>` : "") + (n.tie ? `<tied type="start"/>` : "");
      return { at, text: `<note>${n.p ? pitch(n.p) : "<rest/>"}<duration>${n.dur * Q}</duration>${ties}<voice>1</voice>${TYPES[n.dur]}${tied ? `<notations>${tied}</notations>` : ""}</note>` };
    });
    let start = 0;
    const body = page.bars.map((len, k) => {
      const [from, to] = [start, start + len];
      start = to;
      const head = k
        ? ""
        : `<attributes><divisions>${Q}</divisions><key><fifths>${s.key.sharps}</fifths><mode>${s.key.mode}</mode></key><time><beats>${s.meter[0]}</beats><beat-type>${s.meter[1]}</beat-type></time><clef>${clef}</clef></attributes>${vi ? "" : `<direction placement="above"><direction-type><metronome><beat-unit>quarter</beat-unit><per-minute>${bpm}</per-minute></metronome></direction-type><sound tempo="${bpm}"/></direction>`}`;
      const close = k === page.bars.length - 1 ? `<barline location="right"><bar-style>light-heavy</bar-style></barline>` : "";
      return `<measure number="${s.upbeat ? k : k + 1}"${len < full ? ' implicit="yes"' : ""}>${head}${notes.filter((n) => n.at >= from - 1e-6 && n.at < to - 1e-6).map((n) => n.text).join("")}${close}</measure>`;
    });
    return `<part id="P${vi + 1}">\n${body.join("\n")}\n</part>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">
<score-partwise version="4.0">
<work><work-title>${xml(title)}</work-title></work>
<part-list>${names.map((n, i) => `<score-part id="P${i + 1}"><part-name>${xml(n)}</part-name></score-part>`).join("")}</part-list>
${parts.join("\n")}
</score-partwise>
`;
}

/** A standard MIDI file, one track to a voice. */
export function toMidi(s: Score, bpm: number): Uint8Array {
  const TICKS = 480;
  const vlq = (n: number): number[] => {
    const out = [n & 127];
    for (let x = n >> 7; x > 0; x >>= 7) out.unshift((x & 127) | 128);
    return out;
  };
  const be = (n: number, size: number) => Array.from({ length: size }, (_, i) => (n >> (8 * (size - 1 - i))) & 255);
  const track = (data: number[]) => [0x4d, 0x54, 0x72, 0x6b, ...be(data.length + 4, 4), ...data, 0, 0xff, 0x2f, 0];
  const flats = s.key.sharps < 0 ? 256 + s.key.sharps : s.key.sharps;
  const head = track([
    0, 0xff, 0x51, 3, ...be(Math.round(60000000 / bpm), 3),
    0, 0xff, 0x58, 4, s.meter[0], Math.log2(s.meter[1]), 24, 8,
    0, 0xff, 0x59, 2, flats, s.key.mode === "minor" ? 1 : 0,
  ]);
  const voices = s.lines.map((l, v) => {
    const data: number[] = [];
    let now = 0;
    for (const n of l) {
      if (!n.p) continue;
      const [on, off] = [(n.at * TICKS) / Q, ((n.at + n.dur) * TICKS) / Q];
      data.push(...vlq(on - now), 0x90 | v, midiOf(n.p), 88, ...vlq(off - on), 0x80 | v, midiOf(n.p), 0);
      now = off;
    }
    return track(data);
  });
  return new Uint8Array([0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 1, ...be(1 + voices.length, 2), ...be(TICKS, 2), ...head, ...voices.flat()]);
}
