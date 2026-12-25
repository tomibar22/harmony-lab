import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { midiOf, nameHeOf } from "../../workbook/pitch";
import { MusicView } from "../View";
import { Motif, Turn, motifText, spellLine, stretchMotif, turnMotif, widenMotif } from "../engine/motif";
import { Music, readMusic } from "../engine/music";
import { tensionOf } from "../engine/sonority";

const motif = (midis: number[], durs: number[]): Motif => midis.map((midi, i) => ({ midi, dur: durs[i] }));
const IDEAS: { he: string; notes: Motif }[] = [
  { he: "חמישה צלילים", notes: motif([74, 76, 79, 81, 76], [0.5, 0.5, 1, 1, 1]) },
  { he: "השם של באך", notes: motif([70, 69, 72, 71], [1, 1, 1, 1]) },
  { he: "יום הזעם", notes: motif([77, 76, 77, 74], [1, 1, 1, 1]) },
];
const TURNS: { id: Turn; he: string; says: string }[] = [
  { id: "O", he: "כמו שהוא", says: "" },
  { id: "I", he: "היפוך", says: "כל עלייה הופכת לירידה, באותו גודל." },
  { id: "R", he: "מהסוף", says: "הצליל האחרון בא ראשון, והמקצב איתו." },
  { id: "RI", he: "היפוך מהסוף", says: "גם הכיוונים וגם הסדר מתהפכים." },
];
const SIZES = [{ by: -1, he: "מכווץ", says: "כל מרווח מצטמצם בחצי טון." }, { by: 0, he: "רגיל", says: "" }, { by: 1, he: "מורחב", says: "כל מרווח גדל בחצי טון." }];
const RATES = [{ k: 0.5, he: "מהיר", says: "המשכים קצרים פי שניים, והתנועה נמרצת." }, { k: 1, he: "רגיל", says: "" }, { k: 2, he: "איטי", says: "המשכים ארוכים פי שניים, והתנועה נרגעת." }];

/** One small idea, and what becomes of it. The changes can be combined. */
export function MotifLab() {
  const [idea, setIdea] = useState(0);
  const [turn, setTurn] = useState(1);
  const [size, setSize] = useState(1);
  const [rate, setRate] = useState(1);
  const music = useMemo((): Music => {
    const from = IDEAS[idea].notes;
    let to = stretchMotif(widenMotif(turnMotif(from, TURNS[turn].id), SIZES[size].by), RATES[rate].k);
    if (Math.max(...to.map((n) => n.midi)) > 84) to = to.map((n) => ({ ...n, midi: n.midi - 12 }));
    const n = from.length;
    return {
      meter: [4, 4], bpm: 100, s: `${motifText(from)} | ${motifText(to)}`,
      brackets: [{ from: 0, to: n - 1, text: "הרעיון" }, { from: n, to: 2 * n - 1, text: "עכשיו" }],
    };
  }, [idea, turn, size, rate]);
  const says = [TURNS[turn].says, SIZES[size].says, RATES[rate].says].filter(Boolean).join(" ");
  return (
    <Widget title="מה אפשר לעשות עם רעיון">
      <Levels name="הרעיון" labels={IDEAS.map((x) => x.he)} at={idea} onPick={setIdea} />
      <Levels name="כיוון" labels={TURNS.map((x) => x.he)} at={turn} onPick={setTurn} />
      <Levels name="מרווחים" labels={SIZES.map((x) => x.he)} at={size} onPick={setSize} />
      <Levels name="מהירות" labels={RATES.map((x) => x.he)} at={rate} onPick={setRate} />
      <MusicView key={music.s} music={music} label="הרעיון ומה שנעשה ממנו" />
      <p className="cp-note" aria-live="polite"><Rich text={says || "הרעיון חוזר כמו שהוא. שנו דבר אחד והקשיבו."} /></p>
    </Widget>
  );
}

const TUNE = motif([69, 72, 74, 76, 74, 67, 69, 72, 71, 69], [1, 0.5, 0.5, 1, 1, 0.5, 0.5, 1, 1, 1]);
const WAITS = [{ beats: 1, he: "רבע אחד" }, { beats: 2, he: "שני רבעים" }, { beats: 4, he: "תיבה" }];
const PLACES = [{ down: 12, he: "אותו צליל" }, { down: 19, he: "קווינטה" }, { down: 18, he: "טריטון" }, { down: 13, he: "חצי טון" }];

/** A second voice that repeats the first, after a while and from another note. */
export function CanonLab() {
  const [wait, setWait] = useState(1);
  const [place, setPlace] = useState(0);
  const { music, first, harsh, all } = useMemo(() => {
    const beats = WAITS[wait].beats;
    const low = TUNE.map((n) => ({ ...n, midi: n.midi - PLACES[place].down }));
    const bars = Math.ceil((8 + beats) / 4);
    const m: Music = { meter: [4, 4], bpm: 92, s: motifText(TUNE, 4, 0, bars), b: motifText(low, 4, beats, bars) };
    const pairs = readMusic(m).chords.filter((c) => c.length === 2);
    return { music: m, first: nameHeOf(spellLine(low.map((n) => n.midi))[0]), all: pairs.length, harsh: pairs.filter(([p, q]) => tensionOf(midiOf(q) - midiOf(p)) === "sharp").length };
  }, [wait, place]);
  return (
    <Widget title="קול שמחקה קול">
      <Levels name="מתי הקול השני נכנס" labels={WAITS.map((x) => x.he)} at={wait} onPick={setWait} />
      <Levels name="מאיזה מרחק" labels={PLACES.map((x) => x.he)} at={place} onPick={setPlace} />
      <MusicView key={`${wait}${place}`} music={music} label="חיקוי בשני קולות" />
      <p className="cp-note" aria-live="polite">
        <Rich text={`*הקול השני מתחיל מ${first}, אחרי ${WAITS[wait].he}.* ${harsh ? `${harsh === 1 ? "מפגש אחד חריף" : `${harsh} מפגשים חריפים`} מתוך ${all}.` : `אין אף מפגש חריף בין הקולות.`} ${place > 1 ? "האוזן סולחת, כי היא עוקבת אחרי המנגינה." : ""}`} />
      </p>
    </Widget>
  );
}
