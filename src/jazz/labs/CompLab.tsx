import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { Hits, PATTERNS, compMusic } from "../engine/forms";

const same = (a: Hits, b: Hits) => a.every((x, i) => x === b[i]);
const placeHe = (i: number) => `תיבה ${i < 8 ? 1 : 2}, ${i % 2 ? `אחרי ${((i % 8) - 1) / 2 + 1}` : `פעמה ${(i % 8) / 2 + 1}`}`;

/** What a rhythm of one's own is like. */
function judge(h: Hits): string {
  const n = h.filter(Boolean).length;
  const off = h.filter((x, i) => x && i % 2).length;
  if (!n) return "*שקט.* גם זה ליווי, אבל לא לאורך זמן.";
  if (n > 8) return "*הרבה.* ככה לסולן לא נשאר מקום. נסו למחוק חצי.";
  const push = h[7] || h[15] ? " האקורד שאחרי 4 כבר שייך לתיבה הבאה." : "";
  return `${n === 1 ? "*נגיעה אחת*" : `*${n} נגיעות*`}, ${off === 0 ? "כולן על הפעמה. יציב, וקצת כבד." : off === n ? "כולן בין הפעמות. קליל ודוחף קדימה." : `${off === 1 ? "אחת" : off} מהן בין הפעמות.`}${push}`;
}

/** Two bars, sixteen places. Tap where the chords fall, and hear them over a walking bass. */
export function CompLab() {
  const [hits, setHits] = useState<Hits>(PATTERNS[0].hits);
  const [feel, setFeel] = useState<number>(0);
  const player = usePlayer();
  const music = useMemo(() => compMusic(hits, feel), [hits, feel]);
  const known = PATTERNS.findIndex((p) => p.feel === feel && same(p.hits, hits));
  const set = (f: () => void) => { player.stop(); f(); };
  return (
    <Widget title="איפה נופל האקורד">
      <Levels name="תבנית" labels={PATTERNS.map((p) => p.he)} at={known} onPick={(i) => set(() => { setHits(PATTERNS[i].hits); setFeel(PATTERNS[i].feel); })} />
      <Levels name="התחושה" labels={["סווינג", "בוסה"]} at={feel} onPick={(i) => set(() => setFeel(i))} />
      <div className="jz-beats" dir="ltr" role="group" aria-label="שתי תיבות, שמונה מקומות בכל אחת">
        {hits.map((x, i) => (
          <button key={i} className={`${x ? "on" : ""}${i % 2 ? " off-beat" : ""}`} aria-pressed={x} aria-label={placeHe(i)} onClick={() => set(() => setHits(hits.map((y, k) => (k === i ? !y : y))))}>{i % 2 ? "+" : (i % 8) / 2 + 1}</button>
        ))}
      </div>
      <MusicView music={music} player={player} label="ליווי על ארבע תיבות" />
      <p className="cp-note" aria-live="polite"><Rich text={known >= 0 ? `*${PATTERNS[known].he}.* ${PATTERNS[known].say}` : judge(hits)} /></p>
    </Widget>
  );
}
