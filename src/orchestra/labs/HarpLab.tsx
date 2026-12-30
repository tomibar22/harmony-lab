import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Rich } from "../../workbook/Rich";
import { useOrchestra } from "../engine/sound";
import type { Hit } from "../engine/score";

const LETTERS = ["C", "D", "E", "F", "G", "A", "B"];
const HE = ["דו", "רה", "מי", "פה", "סול", "לה", "סי"];
const NATURAL = [0, 2, 4, 5, 7, 9, 11];
/** The pedals as the harpist's feet find them: left foot D C B, right foot E F G A. */
const FEET: number[][] = [[1, 0, 6], [2, 3, 4, 5]];
const SIGN = ["♭", "♮", "♯"];
const PC = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"];

/** Settings worth knowing, and chords to make the glissando out of. */
const SETS: { he: string; alters: number[]; chord?: number[] }[] = [
  { he: "דו מז׳ור", alters: [0, 0, 0, 0, 0, 0, 0] },
  { he: "מי במול מז׳ור", alters: [0, 0, -1, 0, 0, -1, -1] },
  { he: "סולם טונים שלמים", alters: [0, 0, 0, 1, 1, 1, 1], chord: [0, 2, 4, 6, 8, 10] },
  { he: "אקורד מוקטן", alters: [0, 1, -1, 1, -1, 0, 1], chord: [0, 3, 6, 9] },
  { he: "סולם פנטטוני", alters: [0, 0, 0, -1, 0, 0, 1], chord: [0, 2, 4, 7, 9] },
];

/** Seven pedals, three places each. What they make is heard as a glissando. */
export function HarpLab() {
  const [alters, setAlters] = useState<number[]>(SETS[0].alters);
  const [goal, setGoal] = useState<number | null>(null);
  const player = useOrchestra();
  const pcs = alters.map((a, l) => (NATURAL[l] + a + 12) % 12);
  const sounding = [...new Set(pcs)].sort((a, b) => a - b);
  const target = goal === null ? null : SETS[goal].chord!;
  const hit = target && sounding.every((p) => target.includes(p)) && target.every((p) => sounding.includes(p));
  const gliss = useMemo((): Hit[] => {
    const notes: number[] = [];
    for (let oct = 3; oct <= 6; oct++) for (let l = 0; l < 7; l++) notes.push(12 * (oct + 1) + NATURAL[l] + alters[l]);
    const up = notes.filter((m) => m >= 48 && m <= 96);
    const path = [...up, ...up.slice(0, -1).reverse()];
    return path.map((m, k): Hit => ({ part: 0, inst: "hp", midi: [m], time: k * 0.125, dur: 0.6, dyn: 4, art: "arco", start: 0 }));
  }, [alters]);
  const set = (l: number, a: number) => setAlters((x) => x.map((v, k) => (k === l ? a : v)));
  return (
    <Widget title="שבע הדוושות">
      <div className="or-pedals" dir="ltr" role="group" aria-label="דוושות הנבל">
        {FEET.map((foot, f) => (
          <div key={f} className="or-foot">
            {foot.map((l) => (
              <div key={l} className="or-pedal">
                {[-1, 0, 1].map((a) => (
                  <button key={a} className={alters[l] === a ? "on" : ""} onClick={() => set(l, a)} aria-label={`${HE[l]} ${a < 0 ? "במול" : a > 0 ? "דיאז" : "בקר"}`}>
                    {SIGN[a + 1]}
                  </button>
                ))}
                <b>{LETTERS[l]}</b>
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="or-span" dir="ltr" style={{ textAlign: "center" }}>
        {LETTERS.map((L, l) => `${L}${SIGN[alters[l] + 1]}`).join("  ")}
      </p>
      <p className="or-span">
        <Rich text={`הנבל משמיע עכשיו *${sounding.length} צלילים שונים*: ${sounding.map((p) => PC[p]).join(", ")}.`} />
      </p>
      <div className="wb-actions">
        <button className={`play-btn${player.playing ? " playing" : ""}`} onClick={() => (player.playing ? player.stop() : void player.play(gliss, 60))}>{player.playing ? "עצרו" : "גליסנדו"}</button>
      </div>
      <p className="or-span"><b>כוונונים:</b></p>
      <div className="or-chips">
        {SETS.map((s, k) => (
          <button key={k} className={"or-chip" + (goal === k ? " on" : "")} onClick={() => { setGoal(s.chord ? k : null); if (!s.chord) setAlters(s.alters); }}>
            {s.chord ? `אתגר: ${s.he}` : s.he}
          </button>
        ))}
      </div>
      {target && (
        <p className="or-span" aria-live="polite">
          <Rich text={hit ? `*יש!* הגליסנדו משמיע רק את הצלילים של ${SETS[goal!].he}. כמה מיתרים מכוונים לאותו צליל בשמות שונים, וזה הסוד.` : `כוונו את הדוושות כך שהגליסנדו ישמיע *רק* את ${target.map((p) => PC[p]).join(", ")}. רמז: מיתר יכול להשמיע צליל של מיתר שכן, אם מעלים או מורידים אותו.`} />
          {!hit && <> <button className="play-opt" onClick={() => setAlters(SETS[goal!].alters)}>פתרון</button></>}
        </p>
      )}
    </Widget>
  );
}
