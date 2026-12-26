/** A finished setting as MusicXML, for any notation program: two staves and the
 *  voices of the page, chords included, with its rhythm, its ties and its bars. */

import { displayLabel } from "../../engine/chords";
import { readSymbol, showSymbol } from "../../twentieth/engine/symbols";
import { Key, SpelledPitch, midiOf } from "../../workbook/pitch";
import type { PNote } from "../../components/Passage";
import type { Page } from "./page";

const LETTERS = "CDEFGAB";
/** parts of a quarter note */
const DIVISIONS = 4;
const TYPES: Record<number, string> = {
  4: "<type>whole</type>", 3: "<type>half</type><dot/>", 2: "<type>half</type>", 1.5: "<type>quarter</type><dot/>",
  1: "<type>quarter</type>", 0.75: "<type>eighth</type><dot/>", 0.5: "<type>eighth</type>", 0.25: "<type>16th</type>",
};
const xml = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export type Written = { key: Key; meter: [number, number]; page: Pick<Page, "voices" | "bars" | "onsets" | "colOf">; labels: string[]; /** chord symbols, "Bb7b9": they are written over the staff in place of the labels */ symbols?: string[]; ends: ReadonlySet<number>; title: string; part?: string };

/** a chord symbol: its kind, and the notes that are added to that kind or changed in it */
const KINDS: Record<string, [string, ...[string, number, number][]]> = {
  "": ["major"], "6": ["major-sixth"], "69": ["major-sixth", ["add", 9, 0]], maj7: ["major-seventh"], maj9: ["major-ninth"], maj13: ["major-13th"], "maj7#11": ["major-seventh", ["add", 11, 1]], "maj7#5": ["major-seventh", ["alter", 5, 1]],
  m: ["minor"], m6: ["minor-sixth"], m7: ["minor-seventh"], m9: ["minor-ninth"], m11: ["minor-11th"], mM7: ["major-minor"], m7b5: ["half-diminished"], dim7: ["diminished-seventh"],
  "7": ["dominant"], "9": ["dominant-ninth"], "13": ["dominant-13th"], "7b9": ["dominant", ["add", 9, -1]], "13b9": ["dominant-13th", ["alter", 9, -1]], "13b9#11": ["dominant-13th", ["alter", 9, -1], ["alter", 11, 1]], "7#9": ["dominant", ["add", 9, 1]], "7#11": ["dominant", ["add", 11, 1]], "13#11": ["dominant-13th", ["alter", 11, 1]],
  "7#5": ["dominant", ["alter", 5, 1]], "7b13": ["dominant", ["add", 13, -1]], "7alt": ["dominant", ["add", 9, -1], ["add", 9, 1], ["add", 13, -1]], "7sus": ["suspended-fourth", ["add", 7, 0]], susb9: ["suspended-fourth", ["add", 7, 0], ["add", 9, -1]],
};
export function harmonyXml(sym: string): string {
  const s = readSymbol(sym);
  const [kind, ...degrees] = KINDS[s.sort];
  const name = showSymbol(sym).replace(/^[A-G][♭♯]?/, "");
  return `<harmony placement="above"><root><root-step>${LETTERS[s.root.letter]}</root-step>${s.root.alter ? `<root-alter>${s.root.alter}</root-alter>` : ""}</root><kind text="${name}">${kind}</kind>${degrees
    .map(([type, value, alter]) => `<degree print-object="no"><degree-value>${value}</degree-value><degree-alter>${alter}</degree-alter><degree-type>${type}</degree-type></degree>`)
    .join("")}</harmony>`;
}

export function toMusicXml(o: Written): string {
  const { page, meter } = o;
  const pitch = (p: SpelledPitch) =>
    `<pitch><step>${LETTERS[p.letter]}</step>${p.alter ? `<alter>${p.alter}</alter>` : ""}<octave>${p.octave}</octave></pitch>`;
  const words = (i: number) => o.symbols ? harmonyXml(o.symbols[i]) :
    `<direction placement="below"><direction-type><words font-style="italic">${xml(displayLabel(o.labels[i]))}</words></direction-type><staff>2</staff></direction>`;

  // every written note with its place, voice by voice
  const lines = page.voices.map((v) => {
    let t = 0;
    return v.notes.map((n, k) => {
      const at = t;
      t += n.dur;
      return { ...n, at, before: v.notes[k - 1], after: v.notes[k + 1] };
    });
  });
  const slotAt = new Map(page.colOf.map((c, i) => [page.onsets[c], i]));
  // the name of a chord is written once, with the lowest voice that comes in with it
  const teller = new Map(page.colOf.map((c, i) => [i, lines.reduce((k, v, vi) => (v.some((n) => n.p && n.at === page.onsets[c]) ? vi : k), 0)]));

  let start = 0;
  const upbeat = page.bars.length > 1 && page.bars[0] < meter[0];
  const body = page.bars.map((len, k) => {
    const [from, to] = [start, start + len];
    start = to;
    const parts = page.voices.map((v, vi) =>
      lines[vi]
        .filter((n) => n.at >= from - 1e-6 && n.at < to - 1e-6)
        .map((n) => {
          if (!n.p) return `<forward><duration>${n.dur * DIVISIONS}</duration></forward>`;
          const slot = slotAt.get(n.at);
          const fermata = vi === 0 && slot != null && o.ends.has(slot);
          // in a chord only the notes that stay are tied
          const has = (x: PNote | undefined, p: SpelledPitch) => !!x?.p && [x.p, ...(x.more ?? [])].some((q) => midiOf(q) === midiOf(p));
          const one = (p: SpelledPitch, k: number) => {
            const [from, to] = [!!n.before?.tie && has(n.before, p), !!n.tie && has(n.after, p)];
            const ties = (from ? `<tie type="stop"/>` : "") + (to ? `<tie type="start"/>` : "");
            const tied = (from ? `<tied type="stop"/>` : "") + (to ? `<tied type="start"/>` : "");
            const signs = tied + (fermata && !k ? "<fermata/>" : "");
            return `<note>${k ? "<chord/>" : ""}${pitch(p)}<duration>${n.dur * DIVISIONS}</duration>${ties}<voice>${vi + 1}</voice>${TYPES[n.dur]}${v.stem ? `<stem>${v.stem > 0 ? "up" : "down"}</stem>` : ""}<staff>${v.staff + 1}</staff>${signs ? `<notations>${signs}</notations>` : ""}</note>`;
          };
          return (slot != null && teller.get(slot) === vi ? words(slot) : "") + [n.p, ...(n.more ?? [])].map(one).join("");
        })
        .join("")
    );
    const head =
      k === 0
        ? `<attributes><divisions>${DIVISIONS}</divisions><key><fifths>${o.key.sharps}</fifths><mode>${o.key.mode}</mode></key><time><beats>${meter[0]}</beats><beat-type>${meter[1]}</beat-type></time><staves>2</staves><clef number="1"><sign>G</sign><line>2</line></clef><clef number="2"><sign>F</sign><line>4</line></clef></attributes>`
        : "";
    const close = k === page.bars.length - 1 ? `<barline location="right"><bar-style>light-heavy</bar-style></barline>` : "";
    const number = upbeat ? k : k + 1;
    return `<measure number="${number}"${len < meter[0] ? ' implicit="yes"' : ""}>${head}${parts.join(`<backup><duration>${len * DIVISIONS}</duration></backup>`)}${close}</measure>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">
<score-partwise version="4.0">
<work><work-title>${xml(o.title)}</work-title></work>
<part-list><score-part id="P1"><part-name>${o.part ?? "SATB"}</part-name></score-part></part-list>
<part id="P1">
${body.join("\n")}
</part>
</score-partwise>
`;
}

/** Hands the file to the browser's downloads. */
export function saveMusicXml(o: Written, name: string) {
  const url = URL.createObjectURL(new Blob([toMusicXml(o)], { type: "application/vnd.recordare.musicxml+xml" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${name}.musicxml`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
