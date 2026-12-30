import { ReactNode, useMemo } from "react";
import { LineEar } from "../counterpoint/workbook/lineTasks";
import { PieceEar } from "../counterpoint/workbook/pieceTasks";
import { describe as bartok } from "../bartok/engine/describe";
import { describe as jazz } from "../jazz/engine/describe";
import { WhichTask } from "../rhythm/workbook/taskViews";
import { HearTask } from "../orchestra/workbook/views";
import { asChoice } from "../structure/workbook/tasks";
import { Tell } from "../twentieth/View";
import { EarTask as MusicEar } from "../twentieth/workbook/taskViews";
import { DuoEar } from "../workbook/duoTasks";
import { FigEar } from "../workbook/figTasks";
import { EarTask as HarmonyEar } from "../workbook/writing";
import type { Question } from "./pool";

/** A question for the ear, drawn as its own book draws it. */
export function EarItem({ q, solved, markSolved }: { q: Question; solved: boolean; markSolved: () => void }): ReactNode {
  const on = { solved, markSolved };
  const it = q.data;
  const skel = useMemo(() => (it.kind === "skel" ? asChoice(it) : null), [it]);
  // the same word names three kinds of question: the book tells them apart
  type Of<F extends (x: never) => unknown> = Parameters<F>[0] extends { item: infer I } ? I : never;
  if (it.kind === "duo-ear") return <DuoEar item={it} {...on} />;
  if (it.kind === "fig-ear") return <FigEar item={it} {...on} />;
  if (it.kind === "line-ear") return <LineEar item={it} {...on} />;
  if (it.kind === "which") return <WhichTask item={it} {...on} />;
  if (it.kind === "hear") return <HearTask item={it} {...on} />;
  if (it.kind === "skel") return <MusicEar item={skel as Of<typeof MusicEar>} {...on} />;
  if (q.book.id === "harmony") return <HarmonyEar item={it as Of<typeof HarmonyEar>} {...on} />;
  if (q.book.id === "counterpoint") return <PieceEar item={it as Of<typeof PieceEar>} {...on} />;
  const mine = <MusicEar item={it as Of<typeof MusicEar>} {...on} />;
  const tell = q.book.id === "jazz" ? jazz : q.book.id === "bartok" ? bartok : null;
  return tell ? <Tell.Provider value={tell}>{mine}</Tell.Provider> : mine;
}
