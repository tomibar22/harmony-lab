import { useState } from "react";
import { Widget } from "../../components/ui";
import { Rich } from "../../workbook/Rich";
import { useOrchestra } from "../engine/sound";
import type { Hit } from "../engine/score";
import { midiName } from "../InstrumentCard";

const ROOT = 34; // B♭1: the tenor trombone in first position
const PARTIALS = [8, 7, 6, 5, 4, 3, 2];
const POS = [1, 2, 3, 4, 5, 6, 7];
const noteAt = (partial: number, pos: number) => ROOT + Math.round(12 * Math.log2(partial)) - (pos - 1);

/** Seven positions of the slide, and the partials of each. Two notes on one partial can be joined by a glissando. */
export function SlideLab() {
  const [first, setFirst] = useState<[number, number] | null>(null);
  const [second, setSecond] = useState<[number, number] | null>(null);
  const player = useOrchestra();
  const pick = (partial: number, pos: number) => {
    const m = noteAt(partial, pos);
    if (!first || second) {
      setFirst([partial, pos]);
      setSecond(null);
      void player.play([{ part: 0, inst: "tbn", midi: [m], time: 0, dur: 1, dyn: 4, art: "arco", start: 0 }], 60);
      return;
    }
    setSecond([partial, pos]);
    const a = noteAt(...first);
    const same = first[0] === partial;
    const hits: Hit[] = same
      ? [{ part: 0, inst: "tbn", midi: [a], time: 0, dur: 2, dyn: 4, art: "arco", start: 0, glide: m - a }]
      : [{ part: 0, inst: "tbn", midi: [a], time: 0, dur: 1, dyn: 4, art: "arco", start: 0 }, { part: 0, inst: "tbn", midi: [m], time: 1, dur: 1, dyn: 4, art: "arco", start: 1 }];
    void player.play(hits, 60);
  };
  const say = !first
    ? "הקישו על צליל, ואז על צליל נוסף. אם שניהם על אותו עליון, אפשר להחליק ביניהם."
    : !second
      ? `*${midiName(noteAt(...first))}*: עליון ${first[0]}, מצב ${first[1]}. עכשיו בחרו צליל שני.`
      : first[0] === second[0]
        ? `*גליסנדו אפשרי*: שני הצלילים על העליון ה־${first[0]}, והמגלשה זזה ממצב ${first[1]} למצב ${second[1]}.`
        : `*אין גליסנדו*: ${midiName(noteAt(...first))} על העליון ה־${first[0]} ו־${midiName(noteAt(...second))} על ה־${second[0]}. השפתיים צריכות לקפוץ, והאוזן שומעת שני צלילים נפרדים.`;
  return (
    <Widget title="שבעה מצבים של המגלשה">
      <div className="or-slide" dir="ltr" role="grid" aria-label="מצבי המגלשה והעליונים">
        <div className="or-slide-row head"><span />{POS.map((p) => <b key={p}>{p}</b>)}</div>
        {PARTIALS.map((partial) => (
          <div key={partial} className="or-slide-row">
            <small>{partial}</small>
            {POS.map((pos) => {
              const on = (first && first[0] === partial && first[1] === pos) || (second && second[0] === partial && second[1] === pos);
              return <button key={pos} className={on ? "on" : ""} onClick={() => pick(partial, pos)}>{midiName(noteAt(partial, pos))}</button>;
            })}
          </div>
        ))}
      </div>
      <p className="or-span" aria-live="polite"><Rich text={say} /></p>
      <p className="cp-note"><Rich text="כל שורה היא עליון אחד, וכל עמודה מצב של המגלשה. מצב 1 הוא המגלשה סגורה, ובכל מצב היא ארוכה יותר, והצליל יורד בחצי טון. רוב הצלילים אפשר לנגן ביותר ממקום אחד." /></p>
    </Widget>
  );
}
