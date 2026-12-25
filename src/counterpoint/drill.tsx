import { Drill, Option, Question, pick } from "../components/Drill";
import { Rich } from "../workbook/Rich";

const rich = (x: unknown) => (typeof x === "string" ? <Rich text={x} /> : (x as Question["prompt"]));
const option = (o: Option): Option => (typeof o === "string" && o.includes("{") ? { value: o, label: <Rich text={o} /> } : o);

/** A quick drill over a list of questions; {5} in their text is a scale degree. */
export function RichDrill({ title, list }: { title: string; list: Question[] }) {
  return <Drill title={title} generate={LISTS.get(list) ?? remember(list)} />;
}

// the drill draws a new question whenever its generator changes, so each list keeps one
const LISTS = new Map<Question[], () => Question>();
function remember(list: Question[]) {
  const generate = (): Question => {
    const q = pick(list);
    return { ...q, prompt: rich(q.prompt), explain: rich(q.explain), options: q.options.map(option), answerLabel: q.answerLabel ?? (q.answer.includes("{") ? <Rich text={q.answer} /> : undefined) };
  };
  LISTS.set(list, generate);
  return generate;
}
