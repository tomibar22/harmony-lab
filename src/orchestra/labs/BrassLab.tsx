import { useState } from "react";
import { Widget } from "../../components/ui";
import { Tabs } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { tap } from "../engine/sound";
import { midiName } from "../InstrumentCard";

/** How far each partial is from the tempered note nearest it, in cents: the 7th, 11th, 13th and 14th are out. */
const CENTS = (n: number) => Math.round(1200 * Math.log2(n) - 100 * Math.round(12 * Math.log2(n)));
const near = (f0: number, n: number) => f0 + Math.round(12 * Math.log2(n));

const CROOKS = [
  { he: "F", f0: 29 },
  { he: "E♭", f0: 27 },
  { he: "D", f0: 26 },
];

/** The valves of a trumpet in B♭: what each combination takes away from the open tube. */
const VALVES: { he: string; down: number }[] = [
  { he: "פתוח", down: 0 }, { he: "2", down: 1 }, { he: "1", down: 2 }, { he: "1+2", down: 3 },
  { he: "2+3", down: 4 }, { he: "1+3", down: 5 }, { he: "1+2+3", down: 6 },
];
const TPT = 46; // B♭2, the fundamental of the trumpet in B♭

/** A tube that gives only its harmonics; and valves that lengthen it, seven tubes in one. */
export function BrassLab() {
  const [mode, setMode] = useState(0);
  const [crook, setCrook] = useState(0);
  const [n, setN] = useState<number | null>(null);
  const [valve, setValve] = useState(0);
  const f0 = CROOKS[crook].f0;
  const v = VALVES[valve];
  const series = (base: number, from: number, to: number) => Array.from({ length: to - from + 1 }, (_, k) => from + k).map((p) => ({ p, exact: base + 12 * Math.log2(p), note: near(base, p) }));
  return (
    <Widget title="צינור, שפתיים ושסתומים">
      <Tabs labels={["קרן טבעית", "חצוצרה עם שסתומים"]} at={mode} onPick={(k) => { setMode(k); setN(null); }} />
      {mode === 0 ? (
        <>
          <div className="or-chips">
            <span className="ow-label">כתר:</span>
            {CROOKS.map((c, k) => <button key={c.he} className={"or-chip" + (k === crook ? " on" : "")} onClick={() => { setCrook(k); setN(null); }} dir="ltr">{c.he}</button>)}
          </div>
          <div className="or-chips" dir="ltr">
            {series(f0, 2, 16).map(({ p, exact, note }) => (
              <button key={p} className={"or-chip" + (n === p ? " on" : "") + (Math.abs(CENTS(p)) > 25 ? " or-out" : "")} onClick={() => { setN(p); void tap("hn", exact, { secs: 1.1 }); }}>
                <small>{p}</small> {midiName(note)}
              </button>
            ))}
          </div>
          <p className="or-span" aria-live="polite">
            <Rich text={n === null ? "לכל אורך של צינור יש סדרת עליונים אחת. הנגן בוחר ביניהם רק בשפתיים. הקישו על צליל כדי לשמוע אותו בדיוק כמו שהצינור נותן אותו." : `העליון ה־${n}: *${midiName(near(f0, n))}*${Math.abs(CENTS(n)) > 25 ? `, ${CENTS(n) < 0 ? "נמוך" : "גבוה"} ממנו ב־${Math.abs(CENTS(n))} סנט. *מזויף*: הנגן מתקן אותו ביד שבתוך הפעמון, או מוותר עליו.` : "."}`} />
          </p>
          <p className="cp-note"><Rich text="כדי לנגן בסולם אחר, החליפו הנגנים *כתר*: פיסת צינור באורך אחר. לכן במוזיקה של מוצרט ובטהובן הקרניים כתובות ב־F, ב־E♭, ב־D, ולפעמים מחליפות כתר באמצע פרק." /></p>
        </>
      ) : (
        <>
          <div className="or-chips">
            <span className="ow-label">שסתומים:</span>
            {VALVES.map((x, k) => <button key={x.he} className={"or-chip" + (k === valve ? " on" : "")} onClick={() => { setValve(k); setN(null); }} dir="ltr">{x.he}</button>)}
          </div>
          <div className="or-chips" dir="ltr">
            {series(TPT - v.down, 2, 8).map(({ p, exact, note }) => (
              <button key={p} className={"or-chip" + (n === p ? " on" : "")} onClick={() => { setN(p); void tap("tpt", exact, { secs: 1 }); }}>
                <small>{p}</small> {midiName(note)}
              </button>
            ))}
          </div>
          <p className="or-span" aria-live="polite">
            <Rich text={`${v.down === 0 ? "בלי שסתום: הצינור הקצר, וסדרת העליונים שלו." : v.down === 1 ? `השסתומים *${v.he}* מאריכים את הצינור, וכל הסדרה יורדת בחצי טון.` : `השסתומים *${v.he}* מאריכים את הצינור, וכל הסדרה יורדת ב־${v.down} חצאי טונים.`} שבע הסדרות יחד ממלאות את כל הפערים: כך כל צליל כרומטי אפשרי.`} />
          </p>
        </>
      )}
    </Widget>
  );
}
