import { compose } from "./compose";
import type { Order } from "./jobs";

self.onmessage = (e: MessageEvent<Order>) => self.postMessage({ id: e.data.id, pieces: compose(e.data.ask, e.data.many, e.data.from) });
