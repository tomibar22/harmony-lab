import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import type { Music } from "../../twentieth/engine/music";
import { showSymbol } from "../../twentieth/engine/symbols";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { colourSymbol } from "../engine/build";
import { voicing } from "../engine/voicings";

const BASES = ["maj7", "m7", "7"] as const;
const COLOURS: Record<(typeof BASES)[number], string[]> = {
  maj7: ["9", "11", "♯11", "13"],
  m7: ["9", "11", "13"],
  "7": ["9", "♭9", "♯9", "11", "♯11", "13", "♭13"],
};
const ORDER = ["♭9", "9", "♯9", "11", "♯11", "♭13", "13"];
/** what goes out when something comes in: one ninth, one eleventh and one thirteenth */
const FAMILY = (x: string) => x.replace(/[♭♯]/, "");
const SAY: Record<string, string> = {
  "9": "9 מרחיבה את הצליל, והאופי נשאר.",
  "♭9": "♭9 מושכת חזק הביתה, בעיקר במינור.",
  "♯9": "♯9 היא טרצה קטנה מעל הגדולה: מז'ור ומינור יחד, צליל של בלוז.",
  "11": "11 יושבת חצי טון מעל הטרצה הגדולה, ושתיהן מפריעות זו לזו.",
  "♯11": "♯11 מתרחקת מהטרצה, והאקורד נשמע פתוח ומרחף.",
  "13": "13 היא הסקסטה, אוקטבה למעלה. צבע חם.",
  "♭13": "♭13 מכהה את הדומיננטה ומכינה אקורד מינורי.",
};
const MINOR: Record<string, string> = { "11": "11 במינור נשמעת טבעית: הטרצה קטנה, ואין התנגשות.", "13": "13 במינור מוסיפה גוון דורי. היא יוצרת טריטון עם הטרצה, ולכן מנגנים אותה פחות." };

/** A skeleton of three notes, and the colours that may be laid over it. */
export function ColourLab() {
  const [k, setK] = useState(2);
  const [on, setOn] = useState<string[]>(["9"]);
  const [last, setLast] = useState("9");
  const player = usePlayer();
  const base = BASES[k];
  const sym = colourSymbol("C", base, on);
  const music = useMemo((): Music => {
    const tower = ["3", "7", ...ORDER.filter((x) => on.includes(x))].join(" ");
    return { s: `w ${voicing(`C${base}`, tower, 64)}`, b: "w C3", ...(sym && { changes: sym }), bpm: 60 };
  }, [on, base, sym]);
  const toggle = (x: string) => {
    player.stop();
    setLast(x);
    setOn((l) => (l.includes(x) ? l.filter((y) => y !== x) : [...l.filter((y) => FAMILY(y) !== FAMILY(x)), x]));
  };
  const said = on.includes(last) ? ((base === "m7" && MINOR[last]) || SAY[last]) : on.length ? "הורדתם צבע אחד. מה השתנה?" : "זה השלד: שורש, 3 ו־7.";
  return (
    <Widget title="להוסיף צבע">
      <Levels name="סוג האקורד" labels={BASES.map((b) => `C${b}`)} at={k} onPick={(i) => { player.stop(); setK(i); setOn((l) => l.filter((x) => COLOURS[BASES[i]].includes(x))); }} />
      <div className="wb-chips compact tc-acts" role="group" aria-label="צלילים להוסיף">
        {COLOURS[base].map((x) => (
          <button key={x} className={`wb-chip${on.includes(x) ? " sel" : ""}`} aria-pressed={on.includes(x)} onClick={() => toggle(x)}><bdi dir="ltr">{x}</bdi></button>
        ))}
      </div>
      <MusicView music={music} player={player} label="האקורד עם הצבעים שנבחרו" />
      <p className="cp-note" aria-live="polite"><Rich text={`*${sym ? showSymbol(sym) : "לא במצב הזה"}.* ${said}`} /></p>
    </Widget>
  );
}
