import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { BeatView } from "../BeatView";
import type { Session } from "../Drum";
import type { Beat } from "../engine/line";
import { SON } from "../engine/patterns";

export const FEET: { he: string; pulse: string; say: string }[] = [
  { he: "כל פעמה", pulse: "x x x x", say: "*המטרונום עושה את העבודה.* מכאן מתחילים." },
  { he: "2 ו־4", pulse: ". x . x", say: "*המטרונום הוא המתופף.* ״אחת״ ו״שלוש״ באחריותכם." },
  { he: "רק 4", pulse: ". . . x", say: "*צליל אחד בתיבה, ולא במקום הנוח.* אם הוא מתחיל להרגיש כמו ״אחת״, זזתם." },
  { he: "״ו״", pulse: "..x. ..x. ..x. ..x.", say: "*המטרונום עונה לכם.* בין שתי נקישות שלו נמצאת הפעמה, והיא שלכם." },
  { he: "פעם בשתי תיבות", pulse: "x . . . | . . . .", say: "*שמונה פעמות בין נקישה לנקישה.* כל סטייה קטנה מצטברת, ונחשפת." },
];
const PLAY = [{ he: "רבעים", line: "x x x x" }, { he: "אוף־ביט", line: "..x. ..x. ..x. ..x." }, { he: "סון", line: SON }];

/** A metronome that gives less and less, and then leaves. */
export function InnerLab() {
  const [f, setF] = useState(1);
  const [p, setP] = useState(0);
  const [gone, setGone] = useState(1);
  const beat = useMemo((): Beat => ({ play: PLAY[p].line, pulse: FEET[f].pulse, bpm: 88 }), [f, p]);
  const session = useMemo((): Session => ({ bars: 12, lead: 4, silent: Array.from({ length: 12 }, (_, i) => i).filter((i) => i >= 4 && i % 4 >= 4 - gone) }), [gone]);
  return (
    <Widget title="מטרונום שמוותר לאט">
      <Levels name="המטרונום" labels={FEET.map((x) => x.he)} at={f} onPick={setF} />
      <Levels name="אתם מנגנים" labels={PLAY.map((x) => x.he)} at={p} onPick={setP} />
      <Levels name="כמה תיבות שקט מתוך ארבע" labels={["בלי שקט", "תיבה", "שתיים", "שלוש"]} at={gone} onPick={setGone} />
      <BeatView key={`${f}${p}${gone}`} beat={beat} ways={["grid"]} session={session} />
      <p className="cp-note" aria-live="polite"><Rich text={`${FEET[f].say} ${gone ? `ובכל ארבע תיבות, *${["", "תיבה אחת", "שתי תיבות", "שלוש תיבות"][gone]} של שקט מוחלט.*` : ""}`} /></p>
    </Widget>
  );
}
