import { useMemo, useState } from "react";
import { PlayButton, Widget, usePlayer } from "../../components/ui";
import type { SeqEvent } from "../../engine/audio";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";

const SIZES: { n: number; at: number[] }[] = [
  { n: 5, at: [0, 3] },
  { n: 7, at: [0, 2, 4] },
  { n: 8, at: [0, 3, 6] },
  { n: 9, at: [0, 2, 4, 6] },
];
const ACCENTS = [[52, 57, 62], [50, 57, 60], [53, 57, 64], [48, 55, 62]];

/** in how many orders a bar can be made of twos and threes */
const ways = (n: number): number => (n === 0 ? 1 : n < 2 ? 0 : ways(n - 2) + ways(n - 3));

/** A bar of eighths that is cut into unequal beats by hand. */
export function GroupLab() {
  const [size, setSize] = useState(2);
  const [starts, setStarts] = useState<number[]>(SIZES[2].at);
  const player = usePlayer();
  const { n } = SIZES[size];
  const groups = starts.map((s, i) => (starts[i + 1] ?? n) - s);
  const events = useMemo(
    () => [0, 1].flatMap((round) => Array.from({ length: n }, (_, i): SeqEvent[] => {
      const time = (round * n + i) * 0.5;
      const k = starts.indexOf(i);
      return [{ midi: k < 0 ? 45 : [33, ...ACCENTS[k % ACCENTS.length]], time, dur: 0.4, vel: k < 0 ? 0.3 : 0.95, idx: i }];
    }).flat()),
    [n, starts]
  );
  const toggle = (i: number) => { player.stop(); if (i) setStarts((l) => (l.includes(i) ? l.filter((x) => x !== i) : [...l, i].sort((a, b) => a - b))); };
  const same = new Set(groups).size === 1;
  const text = groups.length === 1 ? "דגש אחד בלבד. התיבה זורמת בלי חלוקה."
    : groups.includes(1) ? "קבוצה של שמינית אחת נשמעת כמו דחיפה אל הדגש הבא."
    : same ? "כל הקבוצות שוות, ולכן הפעימה סדירה."
    : `הפעימות לא שוות. בקבוצות של שתיים ושלוש בלבד יש ${ways(n)} דרכים לחלק ${n} שמיניות.`;
  return (
    <Widget title="לחלק את התיבה">
      <Levels name="כמה שמיניות בתיבה" labels={SIZES.map((s) => String(s.n))} at={size} onPick={(i) => { player.stop(); setSize(i); setStarts(SIZES[i].at); }} />
      <div className="tc-beats" dir="ltr" role="group" aria-label="שמיניות. הקישו כדי להוסיף דגש או להוריד אותו">
        {Array.from({ length: n }, (_, i) => (
          <button key={i} className={`${starts.includes(i) ? "start" : ""}${player.index === i ? " on" : ""}`} aria-pressed={starts.includes(i)} aria-label={`שמינית ${i + 1}`} onClick={() => toggle(i)} />
        ))}
      </div>
      <PlayButton label="השמעה" events={events} bpm={132} player={player} />
      <p className="cp-note" aria-live="polite"><b><bdi dir="ltr">{groups.join(" + ")}</bdi>.</b> <Rich text={text} /></p>
    </Widget>
  );
}

const LENGTHS = [2, 3, 4, 5, 7];
const HIGH = [76, 74, 71, 69, 67, 71, 74];
const LOW = [45, 52, 57, 52, 55, 50, 48];
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

/** Two loops of different lengths that run together until they meet again. */
export function LoopLab() {
  const [top, setTop] = useState(1);
  const [low, setLow] = useState(2);
  const player = usePlayer();
  const [a, b] = [LENGTHS[top], LENGTHS[low]];
  const all = (a * b) / gcd(a, b);
  const events = useMemo(
    () => Array.from({ length: all + 1 }, (_, i): SeqEvent[] => {
      const last = i === all;
      const time = i * 0.5;
      return [
        { midi: HIGH[i % a], time, dur: last ? 2 : 0.45, vel: i % a ? 0.4 : 0.8, idx: last ? 0 : i },
        { midi: LOW[i % b], time, dur: last ? 2 : 0.45, vel: i % b ? 0.45 : 0.95 },
      ];
    }).flat(),
    [a, b, all]
  );
  const row = (n: number, name: string) => (
    <div className="tc-loop" role="img" aria-label={`${name}: לולאה של ${n} שמיניות`}>
      {Array.from({ length: all }, (_, i) => <i key={i} className={`${i % n ? "" : "start"}${player.index === i ? " on" : ""}`} />)}
    </div>
  );
  const pick = (f: () => void) => { player.stop(); f(); };
  return (
    <Widget title="שתי לולאות">
      <Levels name="אורך הלולאה למעלה" labels={LENGTHS.map(String)} at={top} onPick={(i) => pick(() => setTop(i))} />
      <Levels name="אורך הלולאה למטה" labels={LENGTHS.map(String)} at={low} onPick={(i) => pick(() => setLow(i))} />
      <div className="tc-loops" dir="ltr">{row(a, "למעלה")}{row(b, "למטה")}</div>
      <PlayButton label="השמעה" events={events} bpm={120} player={player} />
      <p className="cp-note" aria-live="polite">
        <Rich text={a === b ? "*אותו אורך.* שתי הלולאות תמיד יחד." : `*נפגשות כל ${all} שמיניות.* ${all === a || all === b ? "הקצרה נכנסת בדיוק בתוך הארוכה." : `${all / a} סיבובים למעלה מול ${all / b} למטה. באמצע הדגשים מתפזרים.`}`} />
      </p>
    </Widget>
  );
}
