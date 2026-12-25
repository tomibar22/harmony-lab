import { useEffect, useMemo, useRef, useState } from "react";
import { ExerciseCard, useWbProgress } from "../../workbook/exercise";
import { Rich } from "../../workbook/Rich";
import { OpenTask } from "../../workbook/writing";
import { CpExercise, CpWorkbook } from "./lineLogic";
import { LineEar, LineHunt, LineMark, LineWrite } from "./lineTasks";
import { PieceEar, PieceHunt, PieceLabel, PieceQuiz, PieceTap, PieceWrite } from "./pieceTasks";

const LETTERS = ["א", "ב", "ג", "ד", "ה", "ו", "ז", "ח"];

const huntOptions = (ex: CpExercise): string[] => [
  ...new Set(ex.items.flatMap((it) => ((it.kind === "line-hunt" || it.kind === "hunt") && it.plant ? [it.plant] : []))),
  "none",
];

/** A workbook of the counterpoint book: one exercise open at a time. */
export function CpWorkbookPage({ data }: { data: CpWorkbook }) {
  const unitId = String(data.unit).padStart(2, "0");
  const store = `cp${unitId}`; // apart from the harmony unit of the same number
  const { progress, mark } = useWbProgress(store);
  const [openId, setOpenId] = useState<string | null>(data.exercises[0].id);
  const page = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  // after "to the next exercise": its head comes to the top, and keeps the keyboard's place
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    const head = page.current?.querySelector<HTMLElement>(".wb-card.open .wb-cardhead");
    head?.focus({ preventScroll: true });
    head?.scrollIntoView({ block: "start" });
  }, [openId]);
  const total = data.exercises.reduce((n, e) => n + e.items.length, 0);
  const solved = data.exercises.reduce((n, e) => n + (progress[e.id] ?? []).filter(Boolean).length, 0);
  const options = useMemo(() => new Map(data.exercises.map((e) => [e.id, huntOptions(e)])), [data]);

  return (
    <div className="workbook" ref={page}>
      <div className="lesson-hero">
        <div className="unit-label">קונטרפונקט · ספר עבודה · יחידה {data.unit}</div>
        <h1>{data.title}</h1>
        <p className="lede">
          <Rich text={data.lede} /> נפתרו {solved} מתוך {total}.
        </p>
        <a className="wb-back" href={`#/counterpoint/${unitId}`}>
          → חזרה ליחידה {data.unit}
        </a>
      </div>
      {data.exercises.map((ex, k) => (
        <ExerciseCard
          key={ex.id}
          exId={ex.id}
          title={`${LETTERS[k]} · ${ex.title}`}
          instructions={<Rich text={ex.instructions} />}
          count={ex.items.length}
          done={progress[ex.id] ?? Array.from({ length: ex.items.length }, () => false)}
          open={openId === ex.id}
          onToggle={() => setOpenId((cur) => (cur === ex.id ? null : ex.id))}
          markSolved={(i) => mark(ex.id, i, ex.items.length)}
          onNext={
            k + 1 < data.exercises.length
              ? () => {
                  moved.current = true;
                  setOpenId(data.exercises[k + 1].id);
                }
              : null
          }
        >
          {(i, isSolved, markSolved) => {
            const item = ex.items[i];
            const common = { solved: isSolved, markSolved };
            switch (item.kind) {
              case "line-write":
                return <LineWrite item={item} saveKey={`hl-wb-${store}-work-${ex.id}-${i}`} {...common} />;
              case "line-hunt":
                return <LineHunt item={item} options={options.get(ex.id)!} {...common} />;
              case "line-mark":
                return <LineMark item={item} {...common} />;
              case "line-ear":
                return <LineEar item={item} {...common} />;
              case "write":
                return <PieceWrite item={item} saveKey={`hl-wb-${store}-work-${ex.id}-${i}`} {...common} />;
              case "label":
                return <PieceLabel item={item} saveKey={`hl-wb-${store}-work-${ex.id}-${i}`} {...common} />;
              case "hunt":
                return <PieceHunt item={item} options={options.get(ex.id)!} {...common} />;
              case "tap":
                return <PieceTap item={item} {...common} />;
              case "ear":
                return <PieceEar item={item} {...common} />;
              case "quiz":
                return <PieceQuiz item={item} {...common} />;
              case "open":
                return <OpenTask item={item} {...common} />;
            }
          }}
        </ExerciseCard>
      ))}
    </div>
  );
}
