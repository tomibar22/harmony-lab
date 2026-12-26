/** Composing happens beside the page, so that the page never freezes. */

import { Ask, Piece, compose } from "./compose";

export type Order = { id: number; ask: Ask; many: number; from: number };

let helper: Worker | null = null;
let count = 0;
const waiting = new Map<number, { order: Order; done: (p: Piece[]) => void }>();
const here = (o: Order, done: (p: Piece[]) => void) => setTimeout(() => done(compose(o.ask, o.many, o.from)), 30);

export function order(ask: Ask, many: number, from: number): Promise<Piece[]> {
  return new Promise((done) => {
    count += 1;
    const o: Order = { id: count, ask, many, from };
    if (!helper && typeof Worker !== "undefined") {
      try {
        helper = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
        helper.onmessage = (e: MessageEvent<{ id: number; pieces: Piece[] }>) => {
          waiting.get(e.data.id)?.done(e.data.pieces);
          waiting.delete(e.data.id);
        };
        helper.onerror = () => {
          // no worker after all: whatever is waiting is done here
          helper = null;
          const left = [...waiting.values()];
          waiting.clear();
          left.forEach((x) => here(x.order, x.done));
        };
      } catch {
        helper = null;
      }
    }
    if (!helper) {
      here(o, done);
      return;
    }
    waiting.set(o.id, { order: o, done });
    helper.postMessage(o);
  });
}
