import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Rich } from "../../workbook/Rich";
import { FAMILY_HE, inst } from "../engine/instruments";
import { moveOctave } from "../engine/arrange";
import { hitsOf } from "../engine/score";
import { useOrchestra } from "../engine/sound";
import { ODE } from "../tunes";

type Seat = { id: string; label: string; a: [number, number]; r: [number, number]; play?: string; says: string };

/** The stage as the audience sees it; the conductor stands at the bottom. Angles from the left, in degrees. */
const SEATS: Seat[] = [
  { id: "vn", label: "כינורות I", a: [180, 138], r: [55, 150], says: "הכינורות הראשונים, משמאל למנצח. הם מובילים: רוב המנגינות שלהם." },
  { id: "vn", label: "כינורות II", a: [138, 100], r: [55, 150], says: "הכינורות השניים: אותו כלי, תפקיד אחר. לרוב קול פנימי או הכפלה." },
  { id: "va", label: "ויולות", a: [100, 62], r: [55, 150], says: "הוויולות, באמצע. הן ממלאות את ההרמוניה, ולפעמים יוצאות לשיר." },
  { id: "vc", label: "צ׳לו", a: [62, 22], r: [55, 150], says: "הצ׳לו, מימין. גם בס וגם קול שר." },
  { id: "cb", label: "קונטרבסים", a: [40, 12], r: [150, 205], says: "הקונטרבסים מאחורי הצ׳לו. כמעט תמיד מכפילים אותו אוקטבה נמוך." },
  { id: "hp", label: "נבל", a: [172, 146], r: [150, 205], says: "הנבל, מאחורי הכינורות." },
  { id: "fl", label: "חלילים", a: [120, 90], r: [150, 177], says: "שורת כלי העץ הראשונה: חלילים משמאל, אבובים מימין." },
  { id: "ob", label: "אבובים", a: [90, 60], r: [150, 177], says: "האבובים, ליד החלילים. מכוונים את התזמורת לפני הקונצרט." },
  { id: "cl", label: "קלרינטים", a: [120, 90], r: [177, 205], says: "השורה השנייה: קלרינטים מאחורי החלילים." },
  { id: "bn", label: "בסונים", a: [90, 60], r: [177, 205], says: "והבסונים מאחורי האבובים." },
  { id: "hn", label: "קרנות", a: [140, 106], r: [205, 250], says: "הקרנות, בצד, והפעמון שלהן פונה אחורה. לכן הן נשמעות רכות ועגולות." },
  { id: "tpt", label: "חצוצרות", a: [106, 84], r: [205, 250], says: "החצוצרות, מאחור. הכלים הכי חזקים בתזמורת." },
  { id: "tbn", label: "טרומבונים", a: [84, 62], r: [205, 250], says: "הטרומבונים ליד החצוצרות." },
  { id: "tba", label: "טובה", a: [62, 48], r: [205, 250], says: "הטובה, בסוף שורת כלי המתכת." },
  { id: "timp", label: "טימפני", a: [112, 76], r: [250, 290], play: "q D3 A2 D3 A2 | D3 A2 h D3 | q D3 A2 D3 A2 | D3 A2 h D3", says: "הטימפני, בשורה האחרונה. תופים עם גובה צליל." },
  { id: "snare", label: "כלי הקשה", a: [76, 40], r: [250, 290], play: "e C5 C5 q C5 e C5 C5 q C5 | e C5 C5 C5 C5 h C5 | e C5 C5 q C5 e C5 C5 q C5 | e C5 C5 C5 C5 h C5", says: "כלי ההקשה. כמה נגנים עוברים בין הרבה כלים." },
];

const C = [290, 310];
const pt = (deg: number, r: number) => [C[0] + r * Math.cos((deg * Math.PI) / 180), C[1] - r * Math.sin((deg * Math.PI) / 180)];
const wedge = ({ a, r }: Seat) => {
  const [p1, p2, p3, p4] = [pt(a[0], r[0]), pt(a[0], r[1]), pt(a[1], r[1]), pt(a[1], r[0])];
  return `M${p1} L${p2} A${r[1]} ${r[1]} 0 0 1 ${p3} L${p4} A${r[0]} ${r[0]} 0 0 0 ${p1} Z`;
};

/** The melody that every seat plays, moved by octaves into the middle of what the instrument plays well. */
function lineFor(id: string): string {
  const i = inst(id);
  const mid = (i.safe[0] + i.safe[1]) / 2;
  const oct = Math.round((mid - 74) / 12);
  return moveOctave(ODE.s.split("|").slice(0, 4).join("|"), oct);
}

/** The orchestra on its stage. A tap on a section plays the same melody on it. */
export function SeatingLab() {
  const [on, setOn] = useState<number | null>(null);
  const player = useOrchestra();
  const seat = on === null ? null : SEATS[on];
  const hits = useMemo(() => (seat ? hitsOf({ parts: [{ inst: seat.id, s: seat.play ?? lineFor(seat.id) }], meter: [4, 4] }) : []), [seat]);
  const pick = (k: number) => {
    setOn(k);
    const s = SEATS[k];
    void player.play(hitsOf({ parts: [{ inst: s.id, s: s.play ?? lineFor(s.id) }], meter: [4, 4] }), 96);
  };
  return (
    <Widget title="מפת הבמה">
      <svg className="or-stage" viewBox="0 0 580 330" role="group" aria-label="מפת ישיבה של תזמורת">
        {SEATS.map((s, k) => {
          const mid = pt((s.a[0] + s.a[1]) / 2, (s.r[0] + s.r[1]) / 2);
          return (
            <g key={k} className={`or-seat ${inst(s.id).family}${on === k ? " on" : ""}`} onClick={() => pick(k)} role="button" aria-label={s.label} tabIndex={0} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && pick(k)}>
              <path d={wedge(s)} />
              <text x={mid[0]} y={mid[1] + 3}>{s.label}</text>
            </g>
          );
        })}
        <circle cx={C[0]} cy={C[1] - 14} r="9" fill="var(--ink)" />
        <text x={C[0]} y={C[1] + 12} textAnchor="middle" fontSize="10" fill="var(--ink-soft)">מנצח</text>
      </svg>
      <p className="or-stage-says" aria-live="polite">
        {seat ? <Rich text={`*${seat.label}* · ${FAMILY_HE[inst(seat.id).family]}. ${seat.says}`} /> : "הקישו על קבוצה כדי לשמוע אותה מנגנת את אותה מנגינה."}
      </p>
      {player.playing && hits.length > 0 && <p className="or-stage-says"><button className="play-opt" onClick={player.stop}>עצרו</button></p>}
    </Widget>
  );
}
