import { ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { ExerciseCard, useWbProgress } from "../../workbook/exercise";
import { Rich } from "../../workbook/Rich";
import type { RuleId } from "../engine/rules";
import type { TcItem } from "./tasks";
import { EarTask, HuntTask, KeysTask, LabelTask, OpenTask, QuizTask, TapTask, WriteTask } from "./taskViews";

const LETTERS = ["א", "ב", "ג", "ד", "ה", "ו", "ז", "ח"];

/** A workbook whose tasks are those of this book, and perhaps a few of its own. */
export type Tasks<X> = { unit: number; title: string; lede: string; exercises: { id: string; title: string; instructions: string; items: (TcItem | X)[] }[] };
type Other = { kind: string };
const isHunt = (it: TcItem | Other): it is Extract<TcItem, { kind: "hunt" }> => it.kind === "hunt";

export const huntOptions = (ex: { items: (TcItem | Other)[] }): (RuleId | "none")[] => [...new Set(ex.items.flatMap((it) => (isHunt(it) && it.plant ? [it.plant] : []))), "none"];

/** The book a workbook belongs to: its name, where its units live, and where its progress is kept. */
export type Home = { label: string; href: string; store: string };
const TWENTIETH: Home = { label: "המאה העשרים", href: "#/twentieth/", store: "tc" };

/** A workbook made of these tasks: one exercise open at a time. */
export function TcWorkbookPage<X extends Other = never>({ data, home = TWENTIETH, own }: { data: Tasks<X>; home?: Home; /** draws the tasks that only this workbook has; nothing for all the others */ own?: (item: TcItem | X, on: { solved: boolean; markSolved: () => void; saveKey: string }, ex: { items: (TcItem | X)[] }) => ReactNode }) {
  const unitId = String(data.unit).padStart(2, "0");
  const store = `${home.store}${unitId}`; // apart from the units of the same number in the other books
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
        <div className="unit-label">{home.label} · ספר עבודה · יחידה {data.unit}</div>
        <h1>{data.title}</h1>
        <p className="lede">
          <Rich text={data.lede} /> נפתרו {solved} מתוך {total}.
        </p>
        <a className="wb-back" href={`${home.href}${unitId}`}>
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
            const some = ex.items[i];
            const common = { solved: isSolved, markSolved };
            const saveKey = `hl-wb-${store}-work-${ex.id}-${i}`;
            const drawn = own?.(some, { ...common, saveKey }, ex);
            if (drawn) return drawn;
            const item = some as TcItem;
            switch (item.kind) {
              case "keys": return <KeysTask item={item} {...common} />;
              case "write": return <WriteTask item={item} saveKey={saveKey} {...common} />;
              case "label": return <LabelTask item={item} saveKey={saveKey} {...common} />;
              case "tap": return <TapTask item={item} {...common} />;
              case "hunt": return <HuntTask item={item} options={options.get(ex.id)!} {...common} />;
              case "ear": return <EarTask item={item} {...common} />;
              case "quiz": return <QuizTask item={item} {...common} />;
              case "open": return <OpenTask item={item} {...common} />;
            }
          }}
        </ExerciseCard>
      ))}
    </div>
  );
}
