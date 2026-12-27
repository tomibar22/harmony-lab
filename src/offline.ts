/** Work without a network: public/sw.js keeps every file that was opened, and this side fills and cleans the same store. */

const STORE = "hl";
/** the version all of whose files are here */
const ALL = "hl-offline";
/** the version that was cleaned after */
const BUILD = "hl-build";

type File = [path: string, bytes: number];
export const canKeep = import.meta.env.PROD && typeof window !== "undefined" && "serviceWorker" in navigator && "caches" in window;

/** Every version of the app has a main script with a name of its own. */
const build = () => document.querySelector<HTMLScriptElement>('script[type="module"][src*="/assets/"]')?.getAttribute("src") ?? "";
const files = async (): Promise<File[]> => {
  const res = await fetch("/files.json", { cache: "no-store" });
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
    // the first visit loaded its files before anyone was there to keep them
    const here = performance.getEntriesByType("resource").map((e) => new URL(e.name)).filter((u) => u.origin === window.location.origin && u.pathname.startsWith("/assets/")).map((u) => u.pathname);
    await Promise.all([...new Set([...here, ...(has.has("/") ? [] : ["/"])])].filter((p) => !has.has(p)).map((p) => store.add(p).catch(() => undefined)));
    if (localStorage.getItem(BUILD) === build()) return;
    const list = await files();
    const names = new Set(list.map((f) => f[0]));
    // the page may itself be of the version before: then the cleaning waits for the next visit
    if (!names.has(build())) return;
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
  await store.add("/");
  localStorage.setItem(ALL, build());
  void navigator.storage?.persist?.().catch(() => undefined);
}
