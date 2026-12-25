import { ReactNode, useMemo, useState } from "react";
import { FigText, bidi } from "./ui";

/** Options are plain strings, or value/label pairs when the label needs markup
 *  (e.g. stacked figured-bass numbers). Answers always compare by value. */
export type Option = string | { value: string; label: ReactNode };

export type Question = {
  prompt: ReactNode;
  options: Option[];
  answer: string;
  answerLabel?: ReactNode;   // shown in feedback instead of the raw answer value
  explain?: ReactNode;
  /** keep the options as listed: a yes and a no stay in their places */
  inOrder?: boolean;
};

const valueOf = (o: Option) => (typeof o === "string" ? o : o.value);
// plain-string options pass through FigText so inversion figures render stacked
const labelOf = (o: Option) => (typeof o === "string" ? <FigText text={o} /> : o.label);

const isPhrase = (o: Option) => (typeof o === "string" ? o : o.value).length > 20;

type Props = {
  title: string;
  generate: () => Question;
};

export function Drill({ title, generate }: Props) {
  const [seed, setSeed] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [streak, setStreak] = useState(0);

  // options are always re-shuffled here, so pools may list the correct answer
  // first and no positional pattern ever leaks to the learner
  const q = useMemo(() => {
    const gen = generate();
    return gen.inOrder ? gen : { ...gen, options: shuffle(gen.options) };
  }, [seed, generate]);

  const answer = (opt: string) => {
    if (chosen) return;
    setChosen(opt);
    setTotal((t) => t + 1);
    if (opt === q.answer) {
      setCorrect((c) => c + 1);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
  };

  const next = () => {
    setChosen(null);
    setSeed((s) => s + 1);
  };

  return (
    <div className="widget drill">
      <div className="w-head">
        <div className="w-title"><FigText text={title} /></div>
        <div className="d-stats">
          {total > 0 && (
            <>
              {correct}/{total} נכונות
              {streak >= 3 && <span className="d-streak"> · רצף {streak} 🔥</span>}
            </>
          )}
        </div>
      </div>
      <div className="d-prompt">{bidi(q.prompt)}</div>
      <div className={`d-options${q.options.some(isPhrase) ? " long" : ""}`}>
        {q.options.map((opt) => {
          const val = valueOf(opt);
          let cls = "d-opt";
          if (chosen) {
            if (val === q.answer) cls += " correct";
            else if (val === chosen) cls += " wrong";
          }
          return (
            <button key={val} className={cls} disabled={!!chosen} onClick={() => answer(val)}>
              {labelOf(opt)}
            </button>
          );
        })}
      </div>
      <div className="d-feedback" aria-live="polite">
        {chosen &&
          (chosen === q.answer ? (
            <span style={{ color: "var(--stable)", fontWeight: 700 }}>נכון! {bidi(q.explain)}</span>
          ) : (
            <span>
              <span style={{ color: "var(--accent)", fontWeight: 700 }}>התשובה: {q.answerLabel ?? <FigText text={q.answer} />}. </span>
              {bidi(q.explain)}
            </span>
          ))}
      </div>
      {chosen && (
        <div className="w-foot">
          <button className="play-btn ghost" onClick={next}>
            שאלה הבאה ←
          </button>
        </div>
      )}
    </div>
  );
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
