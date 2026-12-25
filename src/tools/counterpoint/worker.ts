import { Job, work } from "./jobs";

const page = self as unknown as { onmessage: ((e: MessageEvent<{ id: number; job: Job }>) => void) | null; postMessage: (x: unknown) => void };
page.onmessage = (e) => page.postMessage({ id: e.data.id, done: work(e.data.job) });
