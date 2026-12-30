/** A piece in four voices, and a recipe that hands its voices to instruments: the way the lessons and the workshop
 *  make orchestral scores from one source. No UI here. */

import { Art, SCORE_ORDER, inst } from "./instruments";
import { OrchScore, Part } from "./score";

export type VoiceId = "s" | "a" | "t" | "b";
export type Piece = { s: string; a?: string; t?: string; b?: string; meter?: [number, number]; sig?: number; bpm?: number };

/** One instrument playing one voice: how many octaves away, how, and how loud. */
export type Take = { inst: string; oct?: number; art?: Art; dyn?: string; solo?: boolean; players?: number; name?: string };
export type Recipe = Partial<Record<VoiceId, Take[]>>;

/** A line moved by whole octaves: "q C5 D5" two up is "q C7 D7". */
export function moveOctave(line: string, oct: number): string {
  if (!oct) return line;
  return line.replace(/([A-G](?:##?|bb?)?)(-?\d)/g, (_, n: string, o: string) => `${n}${Number(o) + oct}`);
}

/** The ways of playing and dynamic that open a line. */
const opening = (t: Take) => [t.art && t.art !== "arco" ? `[${t.art}]` : "", t.dyn ?? ""].filter(Boolean).join(" ");

const ROMAN = ["I", "II", "III", "IV"];

/** The score of a piece in a recipe, in the order of a score; when one instrument takes two voices, they are I and II. */
export function arrange(piece: Piece, recipe: Recipe): OrchScore {
  const takes: { take: Take; voice: VoiceId }[] = [];
  for (const v of ["s", "a", "t", "b"] as VoiceId[]) for (const take of recipe[v] ?? []) if (piece[v]) takes.push({ take, voice: v });
  const order = (id: string) => SCORE_ORDER.indexOf(id);
  takes.sort((x, y) => order(x.take.inst) - order(y.take.inst) || "satb".indexOf(x.voice) - "satb".indexOf(y.voice));
  const count = new Map<string, number>();
  for (const { take } of takes) if (!take.solo) count.set(take.inst, (count.get(take.inst) ?? 0) + 1);
  const seen = new Map<string, number>();
  const parts: Part[] = takes.map(({ take, voice }) => {
    const n = (seen.get(take.inst) ?? 0) + 1;
    seen.set(take.inst, n);
    const many = (count.get(take.inst) ?? 0) > 1 && !take.solo;
    const name = take.name ?? (many ? `${inst(take.inst).he} ${ROMAN[n - 1] ?? n}` : undefined);
    const s = [opening(take), moveOctave(piece[voice]!, take.oct ?? 0)].filter(Boolean).join(" ");
    return { inst: take.inst, s, from: voice, ...(name && { name }), ...(take.solo && { solo: true }), ...(take.players && { players: take.players }) };
  });
  return { parts, meter: piece.meter, sig: piece.sig, bpm: piece.bpm };
}

/** The first bars of a piece, cut at a bar line. */
export function bars(piece: Piece, from: number, to: number): Piece {
  const cut = (l?: string) => l && l.split("|").slice(from, to).join("|").trim();
  // a value that was set in a bar before the cut has to be said again
  const lead = (l?: string) => {
    if (!l) return l;
    const before = l.split("|").slice(0, from).join(" ").split(/\s+/).filter((w) => /^(3?)[whqest]\.?$/.test(w)).pop();
    const c = cut(l)!;
    return before && !/^(3?)[whqest]\.?\s/.test(c) ? `${before} ${c}` : c;
  };
  return { ...piece, s: lead(piece.s)!, a: lead(piece.a), t: lead(piece.t), b: lead(piece.b) };
}
