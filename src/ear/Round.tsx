import { useEffect, useRef, useState } from "react";
import { FigText } from "../components/text";
import { logMiss, logRight } from "../review";
import { useMiss } from "../workbook/miss";
import { Rich } from "../workbook/Rich";
import { EarItem } from "./EarItem";
import { logEar } from "./score";
import type { Question } from "./pool";

/** One question after another. The first answer is the one that counts; after it one tries until it is right. */
export function Round({ questions, onDone }: { questions: Question[]; onDone: (right: boolean[]) => void }) {
  const [at, setAt] = useState(0);
  const [right, setRight] = useState<boolean[]>([]);
  const [solved, setSolved] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const q = questions[at];
  const answered = right.length > at;
  const first = (ok: boolean) => {
    if (answered) return;
    setRight([...right, ok]);
    logEar(q.book.id, ok);
    if (!ok) logMiss(q.key, q.ex, q.item);
  };
  /** the question is over: what was missed comes back from tomorrow on */
  const over = () => logRight(q.key, q.ex, q.item);
  useMiss(box, () => first(false), at);
  useEffect(() => {
    top.current?.scrollIntoView({ block: "nearest", behavior: at ? "smooth" : "auto" });
  }, [at]);
  const go = (list: boolean[]) => {
    if (at + 1 === questions.length) return onDone(list);
    setSolved(false);
    setAt(at + 1);
  };
  return (
    <div className="ear-round">
      <div className="ear-steps" ref={top} role="img" aria-label={`שאלה ${at + 1} מתוך ${questions.length}`}>
        {questions.map((_, i) => <i key={i} className={i < right.length ? (right[i] ? "ok" : "bad") : i === at ? "now" : ""} />)}
      </div>
      <div ref={box} key={at} className="ear-item">
        <p className="ear-intro"><Rich text={q.intro} /></p>
        <EarItem q={q} solved={false} markSolved={() => { first(true); over(); setSolved(true); }} />
      </div>
      <div className="ear-next">
        {solved ? (
          <>
            <a className="ear-from" href={q.href}>{q.book.title}, יחידה {q.unit.num}: <FigText text={q.unit.title} /></a>
            <button className="play-btn" autoFocus onClick={() => go(right)}>{at + 1 === questions.length ? "לסיכום ←" : "הבאה ←"}</button>
          </>
        ) : (
          <button className="wb-quiet" onClick={() => { first(false); over(); go(answered ? right : [...right, false]); }}>לדלג</button>
        )}
      </div>
    </div>
  );
}
