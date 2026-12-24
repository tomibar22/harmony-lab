import { useMemo, useState } from "react";
import { DuoEar, DuoHunt, DuoLabel, DuoQuiz, DuoWrite } from "./duoTasks";
import { FigEar, FigHunt, FigLabel, FigQuiz, FigWrite } from "./figTasks";
import { ExerciseCard, useWbProgress } from "./exercise";
import { WorkbookHero } from "./items";
import { Rich } from "./Rich";
import { Exercise, WorkbookData } from "./tasks";
import { EarTask, HuntTask, LabelTask, OpenTask, QuizTask, WriteTask } from "./writing";

const LETTERS = ["א", "ב", "ג", "ד", "ה", "ו", "ז", "ח"];

/** The kinds of error an exercise hunts for, plus "all is well". */
const huntOptions = (ex: Exercise): string[] => {
  const kinds = new Set<string>();
  ex.items.forEach((it) => (it.kind === "hunt" || it.kind === "duo-hunt" || it.kind === "fig-hunt") && it.plant && kinds.add(it.plant));
  return [...kinds, "none"];
};

/** A whole workbook, drawn from its data: one exercise open at a time. */
export function WorkbookPage({ data }: { data: WorkbookData }) {
  const unitId = String(data.unit).padStart(2, "0");
  const { progress, mark } = useWbProgress(unitId);
  const [openId, setOpenId] = useState<string | null>(data.exercises[0].id);
  const total = data.exercises.reduce((n, e) => n + e.items.length, 0);
  const solved = data.exercises.reduce((n, e) => n + (progress[e.id] ?? []).filter(Boolean).length, 0);
  const options = useMemo(() => new Map(data.exercises.map((e) => [e.id, huntOptions(e)])), [data]);

  return (
    <div className="workbook">
      <WorkbookHero
        unitNum={data.unit}
        unitId={unitId}
        title={data.title}
        lede={
          <>
            <Rich text={data.lede} /> נפתרו {solved} מתוך {total}.
          </>
        }
      />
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
        >
          {(i, isSolved, markSolved) => {
            const item = ex.items[i];
            const common = { solved: isSolved, markSolved };
            const saveKey = `hl-wb-${unitId}-work-${ex.id}-${i}`;
            switch (item.kind) {
              case "write":
                return <WriteTask item={item} unit={data.unit} saveKey={saveKey} {...common} />;
              case "label":
                return <LabelTask item={item} saveKey={saveKey} {...common} />;
              case "hunt":
                return <HuntTask item={item} unit={data.unit} options={options.get(ex.id)!} {...common} />;
              case "ear":
                return <EarTask item={item} {...common} />;
              case "quiz":
                return <QuizTask item={item} {...common} />;
              case "duo-write":
                return <DuoWrite item={item} saveKey={saveKey} {...common} />;
              case "duo-label":
                return <DuoLabel item={item} saveKey={saveKey} {...common} />;
              case "duo-hunt":
                return <DuoHunt item={item} options={options.get(ex.id)!} {...common} />;
              case "duo-ear":
                return <DuoEar item={item} {...common} />;
              case "duo-quiz":
                return <DuoQuiz item={item} {...common} />;
              case "fig-write":
                return <FigWrite item={item} unit={data.unit} saveKey={saveKey} {...common} />;
              case "fig-label":
                return <FigLabel item={item} saveKey={saveKey} {...common} />;
              case "fig-hunt":
                return <FigHunt item={item} unit={data.unit} options={options.get(ex.id)!} {...common} />;
              case "fig-ear":
                return <FigEar item={item} {...common} />;
              case "fig-quiz":
                return <FigQuiz item={item} {...common} />;
              case "open":
                return <OpenTask item={item} {...common} />;
            }
          }}
        </ExerciseCard>
      ))}
    </div>
  );
}
