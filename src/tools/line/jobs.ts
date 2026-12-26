/** The search runs beside the page, so that the page never freezes. */

import type { Bar, Home } from "../solo/chart";
import { placesOf } from "../solo/hands";
import { Taste, search } from "./compose";
import type { Note } from "./roles";

export type Order = { id: number; bars: Bar[]; home: Home; seed: number; taste: Taste };
export const make = (o: Order): Note[] => search(placesOf(o.bars), o.home, o.seed, o.taste).notes;

let helper: Worker | null = null;
let count = 0;
const waiting = new Map<number, { order: Order; done: (n: Note[]) => void }>();
const here = (o: Order, done: (n: Note[]) => void) => setTimeout(() => done(make(o)), 30);

export function order(ask: Omit<Order, "id">): Promise<Note[]> {
  return new Promise((done) => {
    const o: Order = { ...ask, id: ++count };
    if (!helper && typeof Worker !== "undefined") {
      try {
        helper = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
        helper.onmessage = (e: MessageEvent<{ id: number; notes: Note[] }>) => {
          waiting.get(e.data.id)?.done(e.data.notes);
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
    if (!helper) return void here(o, done);
    waiting.set(o.id, { order: o, done });
    helper.postMessage(o);
  });
}
