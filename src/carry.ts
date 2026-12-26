/** Progress as a link, for another device. Nothing goes through a server: it all sits in the address itself. */

import { save, touch } from "./progress";

type Solved = Record<string, boolean[]>;
export type Pack = { v: 1; /** per unit: when it was open, whether it was read, the sizes of its exercises, and what was solved */ u: Record<string, { at?: number; read?: 1; ex?: Record<string, number>; wb?: Solved }> };

const KEY = /^[a-z]{0,2}\d{2}$/;
const read = <T,>(k: string, none: T): T => {
  try {
    return (JSON.parse(localStorage.getItem(k) ?? "null") as T) ?? none;
  } catch {
    return none;
  }
};

export function packUp(): Pack {
  const u: Pack["u"] = {};
  for (const [k, l] of Object.entries(read<Pack["u"]>("hl-log", {}))) if (KEY.test(k)) u[k] = { at: l.at, ...(l.read && { read: 1 }), ...(l.ex && { ex: l.ex }) };
  for (let i = 0; i < localStorage.length; i++) {
    const m = localStorage.key(i)!.match(/^hl-wb-([a-z]{0,2}\d{2})$/);
    if (m) u[m[1]] = { ...u[m[1]], wb: read<Solved>(m[0], {}) };
  }
  return { v: 1, u };
}

/** Only what looks like progress is let in: the link may come from anywhere. */
export function checked(x: unknown): Pack | null {
  const isObj = (o: unknown): o is Record<string, unknown> => typeof o === "object" && o !== null && !Array.isArray(o);
  if (!isObj(x) || x.v !== 1 || !isObj(x.u)) return null;
  const u: Pack["u"] = {};
  for (const [k, e] of Object.entries(x.u)) {
    if (!KEY.test(k) || !isObj(e)) continue;
    const small = (o: unknown, ok: (v: unknown) => boolean) => (isObj(o) ? Object.fromEntries(Object.entries(o).filter(([n, v]) => /^[\w-]{1,40}$/.test(n) && n !== "__proto__" && ok(v))) : undefined);
    const ex = small(e.ex, (v) => Number.isInteger(v) && (v as number) > 0 && (v as number) < 200) as Record<string, number> | undefined;
    const wb = small(e.wb, (v) => Array.isArray(v) && v.length < 200 && v.every((b) => typeof b === "boolean" || b === null)) as Solved | undefined;
    u[k] = { ...(typeof e.at === "number" && { at: e.at }), ...(e.read === 1 && { read: 1 }), ...(ex && { ex }), ...(wb && { wb }) };
  }
  return { v: 1, u };
}

/** What was done here and what was done there: nothing is lost on either side. */
export function unpack(p: Pack) {
  const log = read<Pack["u"]>("hl-log", {});
  for (const [k, e] of Object.entries(p.u)) {
    const mine = log[k];
    const { wb, ...rest } = e;
    log[k] = { ...mine, ...rest, at: Math.max(mine?.at ?? 0, e.at ?? 0) || Date.now(), ...((mine?.read || e.read) && { read: 1 as const }), ex: { ...mine?.ex, ...e.ex } };
    if (!wb) continue;
    const have = read<Solved>(`hl-wb-${k}`, {});
    for (const [ex, list] of Object.entries(wb)) {
      const old = have[ex] ?? [];
      have[ex] = Array.from({ length: Math.max(old.length, list.length) }, (_, i) => !!old[i] || !!list[i]);
    }
    save(`hl-wb-${k}`, have);
  }
  save("hl-log", log);
  touch();
}

export const sizeOf = (p: Pack) => ({
  units: Object.values(p.u).filter((e) => e.read || e.wb).length,
  solved: Object.values(p.u).reduce((n, e) => n + Object.values(e.wb ?? {}).reduce((m, l) => m + l.filter(Boolean).length, 0), 0),
});

/* ---------------- as text ---------------- */

const through = async (bytes: Uint8Array, by: CompressionStream | DecompressionStream) =>
  new Uint8Array(await new Response(new Blob([bytes as BlobPart]).stream().pipeThrough(by as ReadableWritablePair<Uint8Array, Uint8Array>)).arrayBuffer());

export async function toText(p: Pack): Promise<string> {
  const small = await through(new TextEncoder().encode(JSON.stringify(p)), new CompressionStream("deflate-raw"));
  let s = "";
  small.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
export async function fromText(t: string): Promise<Pack | null> {
  try {
    const raw = Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
    return checked(JSON.parse(new TextDecoder().decode(await through(raw, new DecompressionStream("deflate-raw")))));
  } catch {
    return null;
  }
}
