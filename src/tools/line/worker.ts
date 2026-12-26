import { type Order, make } from "./jobs";

self.onmessage = (e: MessageEvent<Order>) => self.postMessage({ id: e.data.id, notes: make(e.data) });
