/** Work without a network: public/sw.js keeps every file that was opened, and this side fills and cleans the same store. */

import { EN } from "./lang";

const STORE = "hl";
/** each language is a page of its own, and its files are its own */
const HOME = EN ? "/en/" : "/";
/** the version all of whose files are here */
const ALL = EN ? "hl-offline-en" : "hl-offline";
/** the version that was cleaned after */
const BUILD = EN ? "hl-build-en" : "hl-build";

type File = [path: string, bytes: number];
export const canKeep = import.meta.env.PROD && typeof window !== "undefined" && "serviceWorker" in navigator && "caches" in window;

/** Every version of the app has a main script with a name of its own. */
const build = () => document.querySelector<HTMLScriptElement>('script[type="module"][src*="/assets/"]')?.getAttribute("src") ?? "";
const files = async (home = HOME): Promise<File[]> => {
  const res = await fetch(`${home}files.json`, { cache: "no-store" });
  if (!res.ok) throw new Error(String(res.status));
  return res.json();
};
const kept = async (store: Cache) => new Set((await store.keys()).map((r) => new URL(r.url).pathname));

export function keepOffline() {
  if (!canKeep) return;
  const start = async () => {
    await navigator.serviceWorker.register("/sw.js");
    await navigator.serviceWorker.ready;
    const store = await caches.open(STORE);
    const has = await kept(store);
    const keep = (p: string) => {
      if (has.has(p)) return;
      has.add(p);
      store.match(p).then(async (there) => { if (!there) await store.add(p); }).catch(() => has.delete(p));
    };
    keep("/");
    keep(HOME);
    // the first visit loads its files before anyone is there to keep them, and some are still on their way
    new PerformanceObserver((seen) => seen.getEntries().forEach(({ name }) => {
      const url = new URL(name);
      if (url.origin === window.location.origin && url.pathname.startsWith("/assets/")) keep(url.pathname);
    })).observe({ type: "resource", buffered: true });
    if (localStorage.getItem(BUILD) === build()) return;
    const list = await files();
    const names = new Set(list.map((f) => f[0]));
    // the page may itself be of the version before: then the cleaning waits for the next visit
    if (!names.has(build())) return;
    // what the other language needs stays too
    for (const f of await files(EN ? "/" : "/en/")) names.add(f[0]);
    for (const p of has) if (p.startsWith("/assets/") && !names.has(p)) await store.delete(p);
    localStorage.setItem(BUILD, build());
    if (localStorage.getItem(ALL)) await keepAll();
  };
  const go = () => void start().catch(() => undefined);
  if (document.readyState === "complete") go();
  else window.addEventListener("load", go, { once: true });
}

export const allKept = () => canKeep && !!build() && localStorage.getItem(ALL) === build();

/** How much is still missing, in bytes. */
export async function missing(): Promise<number> {
  const [list, has] = await Promise.all([files(), caches.open(STORE).then(kept)]);
  return list.reduce((n, [p, bytes]) => n + (has.has(p) ? 0 : bytes), 0);
}

/** Brings every file that is not here yet; what arrived stays, also when the network breaks in the middle. */
export async function keepAll(tell: (part: number) => void = () => undefined): Promise<void> {
  const store = await caches.open(STORE);
  const [list, has] = await Promise.all([files(), kept(store)]);
  const total = list.reduce((n, f) => n + f[1], 0);
  let done = list.reduce((n, [p, bytes]) => n + (has.has(p) ? bytes : 0), 0);
  const todo = list.filter(([p]) => !has.has(p));
  tell(done / total);
  const work = async () => {
    for (let f = todo.shift(); f; f = todo.shift()) {
      await store.add(f[0]);
      tell((done += f[1]) / total);
    }
  };
  await Promise.all([work(), work(), work(), work()]);
  await store.add(HOME);
  localStorage.setItem(ALL, build());
  void navigator.storage?.persist?.().catch(() => undefined);
}
