/** The heavy work happens beside the page, so that the page never freezes. */

import { Idea, Outcome, Wish, compose } from "./compose";
import { Again, Rescue, recompose, rescues } from "./edit";
import type { Score } from "./score";

export type Job =
  | { kind: "compose"; wish: Wish; many: number; seen: Idea[]; from: number }
  | { kind: "again"; wish: Wish; score: Score; again: Again };
export type Done = { ideas?: Idea[]; stuck?: number | null; rescues?: Rescue[]; score?: Score | null };

export function work(job: Job): Done {
  if (job.kind === "again") return { score: recompose(job.wish, job.score, job.again) };
  const out: Outcome = compose(job.wish, job.many, job.seen, job.from);
  return { ...out, rescues: out.ideas.length || job.seen.length ? [] : rescues(job.wish) };
}

let helper: Worker | null = null;
let count = 0;
const waiting = new Map<number, { job: Job; done: (d: Done) => void }>();

const here = (job: Job, done: (d: Done) => void) => setTimeout(() => done(work(job)), 30);

/** In a worker where there is one, otherwise right here after a breath. */
export function ask(job: Job): Promise<Done> {
  return new Promise((done) => {
    if (typeof Worker === "undefined") {
      here(job, done);
      return;
    }
    if (!helper) {
      try {
        helper = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
        helper.onmessage = (e: MessageEvent<{ id: number; done: Done }>) => {
          waiting.get(e.data.id)?.done(e.data.done);
          waiting.delete(e.data.id);
        };
        helper.onerror = () => {
          // no worker after all: whatever is waiting is done here
          helper = null;
          const left = [...waiting.values()];
          waiting.clear();
          left.forEach((x) => here(x.job, x.done));
        };
      } catch {
        here(job, done);
        return;
      }
    }
    count += 1;
    waiting.set(count, { job, done });
    helper.postMessage({ id: count, job });
  });
}
