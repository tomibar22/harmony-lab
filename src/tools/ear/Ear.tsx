import { useState } from "react";
import { BOOKS, BookId } from "../../books";
import { CheckIcon, CloseIcon } from "../../components/icons";
import { FigText } from "../../components/text";
import { Question, draw, unitsWithEar } from "../../ear/pool";
import { Round } from "../../ear/Round";
import { earScore } from "../../ear/score";
import { anyProgress, save, unitState, useProgressVersion } from "../../progress";
import { Levels } from "../../counterpoint/Choice";

const STORE = "hl-tool-ear";
type Choice = { books: BookId[]; n: number; seen: boolean };
const ALL = BOOKS.map((b) => b.id);
const SIZES = [5, 10, 20];
function kept(): Choice {
  try {
    const s = JSON.parse(localStorage.getItem(STORE) ?? "null") as Choice | null;
    const books = s?.books?.filter((b) => ALL.includes(b));
    if (s && books?.length) return { books, n: SIZES.includes(s.n) ? s.n : 10, seen: !!s.seen };
  } catch {
    /* start with everything */
  }
  return { books: ALL, n: 10, seen: false };
}
const opened = (key: string) => unitState(key).opened;

type Stage = { at: "door" } | { at: "round"; qs: Question[] } | { at: "end"; qs: Question[]; right: boolean[] };

/** A test for the ear from all the books at once. */
export function Ear() {
  useProgressVersion();
  const [set, setSet] = useState(kept);
  const [stage, setStage] = useState<Stage>({ at: "door" });
  const [busy, setBusy] = useState(false);
  const change = (p: Partial<Choice>) => { const s = { ...set, ...p }; setSet(s); save(STORE, s); };
  const score = earScore();
  const mine = anyProgress();
  const only = set.seen && mine ? opened : undefined;
  const ready = BOOKS.some((b) => set.books.includes(b.id) && unitsWithEar(b).some((u) => !only || only(b.store + u.id)));
  const begin = async () => {
    setBusy(true);
    const qs = await draw(set.n, { books: set.books, only });
    setBusy(false);
    if (qs.length) setStage({ at: "round", qs });
  };
  return (
    <div className="tool-wrap">
      <div className="workbook"><a className="wb-back" href="#/">→ לדף הבית</a></div>
      <div className="kicker">כלי · שמיעה</div>
      <h1>מבחן שמיעה</h1>
      <p className="lede">שאלות מכל הספרים, בסדר מעורב. מקשיבים ועונים, ורק אז רואים את התווים.</p>
      <section className="hz-panel ear">
        {stage.at === "door" && (
          <>
            <div className="ear-books" role="group" aria-label="מאיזה ספרים">
              {BOOKS.map((b) => {
                const on = set.books.includes(b.id);
                const s = score[b.id];
                return (
                  <button key={b.id} className={"ear-book" + (on ? " sel" : "")} aria-pressed={on} onClick={() => change({ books: on ? (set.books.length > 1 ? set.books.filter((x) => x !== b.id) : set.books) : [...set.books, b.id] })}>
                    <span className="ear-tick" aria-hidden>{on && <CheckIcon />}</span>
                    <b>{b.title}</b>
                    {s && s[1] >= 3 && (
                      <span className="ear-score">
                        <span className="book-bar" aria-hidden><i style={{ inlineSize: `${(s[0] / s[1]) * 100}%` }} /></span>
                        {Math.round((s[0] / s[1]) * 100)}% מהפעם הראשונה
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="ear-start">
              <Levels name="כמה שאלות" labels={SIZES.map((n) => `${n} שאלות`)} at={SIZES.indexOf(set.n)} onPick={(i) => change({ n: SIZES[i] })} />
              {mine && <button className={"wb-chip" + (set.seen ? " sel" : "")} aria-pressed={set.seen} onClick={() => change({ seen: !set.seen })}>רק מיחידות שפתחתי</button>}
              <button className="play-btn" disabled={!ready || busy} onClick={() => void begin()}>{busy ? "רגע…" : "להתחיל"}</button>
            </div>
            {!ready && <p className="hz-note">עוד לא פתחתם יחידה בספרים האלה.</p>}
          </>
        )}
        {stage.at === "round" && <Round questions={stage.qs} onDone={(right) => setStage({ at: "end", qs: stage.qs, right })} />}
        {stage.at === "end" && (
          <div className="ear-end" ref={(el) => el?.scrollIntoView({ block: "nearest" })}>
            <h2>{stage.right.filter(Boolean).length} מתוך {stage.qs.length} מהפעם הראשונה</h2>
            {stage.right.includes(false) && <p className="hz-note">מה שלא הצליח נכנס ל<a href="#/review">חזרה</a>, ויחזור מחר.</p>}
            <ul>
              {stage.qs.map((q, i) => (
                <li key={i} className={stage.right[i] ? "ok" : "bad"}>
                  <span className="ear-tick" role="img" aria-label={stage.right[i] ? "נכון" : "לא מהפעם הראשונה"}>{stage.right[i] ? <CheckIcon /> : <CloseIcon />}</span>
                  <a href={q.href}><FigText text={q.unit.title} /></a>
                  <span>{q.book.title}, יחידה {q.unit.num}</span>
                </li>
              ))}
            </ul>
            <div className="wb-actions">
              <button className="play-btn" disabled={busy} onClick={() => void begin()}>עוד סיבוב</button>
              <button className="play-btn ghost" onClick={() => setStage({ at: "door" })}>לבחור ספרים</button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
