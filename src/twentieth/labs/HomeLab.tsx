import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { MusicView } from "../View";
import { Wheel, pcHe } from "../Wheel";
import { Q, walkAlong } from "../engine/chords";
import { numeral } from "../engine/scales";
import { commonTriads } from "../engine/homes";
import { mod12 } from "../engine/sonority";

const PILLARS = [
  { he: "קווינטות", by: [5, 7], says: "עמוד מכל צד, קווינטה למטה וקווינטה למעלה. הבית הכי יציב." },
  { he: "טרצות", by: [8, 4], says: "הטוניקה עומדת בין שתי טרצות גדולות. בית צבעוני, עם פחות דחיפה." },
  { he: "סקונדות", by: [1, 11], says: "חצי טון מלמעלה וחצי טון מלמטה. שני השכנים לוחצים פנימה." },
  { he: "טריטון", by: [5, 11], says: "בין שני העמודים יש טריטון, והוא נפתר אל הטוניקה." },
];

/** Three chords that make a home: a tonic, and one support on each side of it. */
export function PillarLab() {
  const [tonic, setTonic] = useState(0);
  const [kind, setKind] = useState(1);
  const player = usePlayer();
  const [a, b] = PILLARS[kind].by.map((x) => mod12(tonic + x));
  const roots = [tonic, a, b, tonic];
  const music = useMemo(() => walkAlong([tonic, a, b, tonic], ["M"]), [tonic, a, b]);
  return (
    <Widget title="שלושה אקורדים שבונים בית">
      <Levels name="העמודים" labels={PILLARS.map((p) => p.he)} at={kind} onPick={(i) => { player.stop(); setKind(i); }} />
      <div className="tc-duo">
        <Wheel order="chromatic" marks={[tonic]} also={[a, b]} at={player.index === null ? null : roots[player.index]} onPick={(pc) => { player.stop(); setTonic(pc); }} label="שנים־עשר הצלילים לפי הסדר. הקישו כדי לבחור טוניקה" />
        <MusicView music={music} player={player} about label={roots.map(pcHe).join(", ")} />
      </div>
      <p className="cp-note" aria-live="polite"><Rich text={`*${pcHe(tonic)} במרכז, ${pcHe(a)} ו${pcHe(b)} סביבו.* ${PILLARS[kind].says}`} /></p>
    </Widget>
  );
}

/** the two keys whose supports are written with other letters than usual */
const NAMED: Record<number, Record<number, string>> = { 1: { 6: "Gb4" }, 6: { 1: "C#4" } };

/** From one major key to another, over a chord that lives in both. */
export function BridgeLab() {
  const [to, setTo] = useState(2);
  const [at, setAt] = useState(0);
  const player = usePlayer();
  const common = useMemo(() => commonTriads(0, to), [to]);
  const pivot = common[Math.min(at, common.length - 1)];
  const { roots, music } = useMemo(() => {
    const road: [number, Q][] = [[0, "M"], [5, "M"], [0, "M"], ...(pivot ? [[pivot.root, pivot.q] as [number, Q]] : []), ...([[to + 5, "M"], [to + 7, "M"], [to, "M"]] as [number, Q][])];
    return { roots: road.map(([r]) => mod12(r)), music: walkAlong(road.map(([r]) => mod12(r)), road.map(([, q]) => q), NAMED[to]) };
  }, [to, pivot]);
  const name = pivot && `${pcHe(pivot.root)} ${pivot.q === "M" ? "מז׳ור" : "מינור"}`;
  const text = pivot
    ? `*${name} הוא הגשר.* בדו מז׳ור הוא ${numeral(pivot.from, pivot.q)}, וב${pcHe(to)} מז׳ור הוא ${numeral(pivot.to, pivot.q)}. ${common.length === 1 ? "אין גשר אחר." : common.length === 2 ? "יש שני גשרים אפשריים." : `יש ${common.length} גשרים אפשריים.`}`
    : `*אין אקורד משותף לדו מז׳ור ול${pcHe(to)} מז׳ור.* קופצים ישר פנימה, ושלושה אקורדים מספיקים כדי להתיישב.`;
  return (
    <Widget title="גשר בין שני מרכזים">
      <div className="tc-duo">
        <Wheel marks={[0]} also={[to]} at={player.index === null ? null : roots[player.index]} onPick={(pc) => { if (pc) { player.stop(); setTo(pc); setAt(0); } }} label="מעגל הקווינטות. הקישו על המרכז החדש" />
        <div>
          <MusicView music={music} player={player} about label={`מדו מז׳ור ל${pcHe(to)} מז׳ור`} />
        </div>
      </div>
      {common.length > 1 && <div style={{ marginTop: "0.9rem" }}><Levels name="הגשר" labels={common.map((c) => `${pcHe(c.root)} ${c.q === "M" ? "מז׳ור" : "מינור"}`)} at={Math.min(at, common.length - 1)} onPick={(i) => { player.stop(); setAt(i); }} /></div>}
      <p className="cp-note" aria-live="polite"><Rich text={text} /></p>
    </Widget>
  );
}
