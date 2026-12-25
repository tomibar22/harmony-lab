/** A finished setting as MusicXML, for any notation program: two staves, two
 *  voices on each, quarter notes with a half note under every fermata. */

import { displayLabel } from "../../engine/chords";
import { SatbChord, VOICES, VoiceName } from "../../engine/voiceLeading";
import { Key, SpelledPitch } from "../../workbook/pitch";

const LETTERS = "CDEFGAB";
const STEM: Record<VoiceName, string> = { s: "up", a: "down", t: "up", b: "down" };
const xml = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function toMusicXml(o: { key: Key; chords: SatbChord[]; labels: string[]; ends: ReadonlySet<number>; title: string }): string {
  // quarters; phrases end long, so bars are filled in fours and notes never split
  const bars: number[][] = [[]];
  let room = 4;
  o.chords.forEach((_, i) => {
    const d = o.ends.has(i) ? 2 : 1;
    if (room < d) {
      bars.push([]);
      room = 4;
    }
    bars[bars.length - 1].push(i);
    room -= d;
    if (room === 0 && i < o.chords.length - 1) {
      bars.push([]);
      room = 4;
    }
  });

  const pitch = (p: SpelledPitch) =>
    `<pitch><step>${LETTERS[p.letter]}</step>${p.alter ? `<alter>${p.alter}</alter>` : ""}<octave>${p.octave}</octave></pitch>`;
  const note = (v: VoiceName, i: number) => {
    const end = o.ends.has(i);
    const voice = VOICES.indexOf(v) + 1;
    return `<note>${pitch(o.chords[i][v])}<duration>${end ? 2 : 1}</duration><voice>${voice}</voice><type>${end ? "half" : "quarter"}</type><stem>${STEM[v]}</stem><staff>${voice <= 2 ? 1 : 2}</staff>${end && v === "s" ? "<notations><fermata/></notations>" : ""}</note>`;
  };
  const words = (i: number) =>
    `<direction placement="below"><direction-type><words font-style="italic">${xml(displayLabel(o.labels[i]))}</words></direction-type><staff>2</staff></direction>`;

  const body = bars
    .filter((b) => b.length)
    .map((bar, k) => {
      const len = bar.reduce((s, i) => s + (o.ends.has(i) ? 2 : 1), 0);
      const back = `<backup><duration>${len}</duration></backup>`;
      const head =
        k === 0
          ? `<attributes><divisions>1</divisions><key><fifths>${o.key.sharps}</fifths><mode>${o.key.mode}</mode></key><time><beats>4</beats><beat-type>4</beat-type></time><staves>2</staves><clef number="1"><sign>G</sign><line>2</line></clef><clef number="2"><sign>F</sign><line>4</line></clef></attributes>`
          : "";
      const lines = VOICES.map((v) => bar.map((i) => (v === "b" ? words(i) : "") + note(v, i)).join("")).join(back);
      const close = k === bars.filter((b) => b.length).length - 1 ? `<barline location="right"><bar-style>light-heavy</bar-style></barline>` : "";
      return `<measure number="${k + 1}"${len < 4 ? ' implicit="yes"' : ""}>${head}${lines}${close}</measure>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">
<score-partwise version="4.0">
<work><work-title>${xml(o.title)}</work-title></work>
<part-list><score-part id="P1"><part-name>SATB</part-name></score-part></part-list>
<part id="P1">
${body}
</part>
</score-partwise>
`;
}
