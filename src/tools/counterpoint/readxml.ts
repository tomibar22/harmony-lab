/** A melody out of a MusicXML file: the top line of the first part. Read as
 *  plain text, so that it works in a page, in a worker and in a test alike. */

import type { SpelledPitch } from "../../workbook/pitch";
import type { Meter } from "./score";

export type Read = { sharps: number; mode: "major" | "minor" | null; meter: Meter; /** quarters */ upbeat: number; notes: { p: SpelledPitch | null; dur: number }[] };

const inner = (text: string, tag: string): string | null => new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`).exec(text)?.[1] ?? null;
const num = (text: string, tag: string): number | null => {
  const x = inner(text, tag);
  return x === null ? null : Number(x.trim());
};

/** `null` when there is no melody in it that the workshop can write. */
export function readMusicXml(text: string): Read | null {
  const part = /<part\s[^>]*>([\s\S]*?)<\/part>/.exec(text)?.[1];
  if (!part) return null;
  const measures = [...part.matchAll(/<measure\b[^>]*>([\s\S]*?)<\/measure>/g)].map((m) => m[1]);
  let divisions = 1;
  let meter: Meter = [4, 4];
  let [sharps, mode] = [0, null as Read["mode"]];
  let metered = false;
  const notes: Read["notes"] = [];
  let voice: string | null = null;
  let upbeat = 0;
  let held = false;
  measures.forEach((m, k) => {
    divisions = num(m, "divisions") ?? divisions;
    const fifths = num(m, "fifths");
    if (fifths !== null && !notes.length) {
      sharps = fifths;
      const x = inner(m, "mode")?.trim();
      mode = x === "minor" || x === "major" ? x : null;
    }
    const [n, d] = [num(m, "beats"), num(m, "beat-type")];
    if (n && d && !metered) {
      meter = [n, d];
      metered = true;
    }
    let len = 0;
    for (const x of m.matchAll(/<note\b[^>]*>([\s\S]*?)<\/note>/g)) {
      const body = x[1];
      if (/<chord\s*\/>/.test(body) || /<grace\b/.test(body) || /<cue\s*\/>/.test(body)) continue;
      const v = inner(body, "voice")?.trim() ?? "1";
      voice ??= v;
      if (v !== voice) continue;
      const dur = Math.round(((num(body, "duration") ?? 0) / divisions) * 1e4) / 1e4;
      if (dur <= 0) continue;
      len += dur;
      const step = inner(body, "step")?.trim();
      const p = step ? { letter: "CDEFGAB".indexOf(step), alter: num(body, "alter") ?? 0, octave: num(body, "octave") ?? 4 } : null;
      const last = notes[notes.length - 1];
      if (held && p && last?.p) last.dur += dur;
      else if (!p && last && !last.p) last.dur += dur;
      else notes.push({ p, dur });
      held = /<tie\s[^>]*type="start"/.test(body);
    }
    const full = (meter[0] * 4) / meter[1];
    if (k === 0 && len < full - 1e-6 && measures.length > 1) upbeat = len;
  });
  while (notes.length && !notes[notes.length - 1].p) notes.pop();
  if (meter[0] === 2 && meter[1] === 2) meter = [4, 4];
  if (meter[0] === 12 && meter[1] === 8) meter = [6, 8];
  const known = ["4/4", "3/4", "2/4", "6/8"].includes(meter.join("/"));
  // sixteenths are the smallest value here
  const fits = notes.every((n) => Math.abs(n.dur * 4 - Math.round(n.dur * 4)) < 1e-3 && (!n.p || (n.p.letter >= 0 && Math.abs(n.p.alter) <= 2)));
  return known && fits && notes.filter((n) => n.p).length >= 3 && Math.abs(sharps) <= 6 ? { sharps, mode, meter, upbeat, notes } : null;
}

/** The score inside a compressed .mxl file, or the text of a plain one. */
export async function openFile(file: Blob): Promise<string> {
  const data = new Uint8Array(await file.arrayBuffer());
  if (data[0] !== 0x50 || data[1] !== 0x4b) return new TextDecoder(data[0] === 0xff ? "utf-16le" : data[0] === 0xfe ? "utf-16be" : "utf-8").decode(data);
  const view = new DataView(data.buffer);
  // the list of contents stands at the end of the archive
  let end = data.length - 22;
  while (end > 0 && view.getUint32(end, true) !== 0x06054b50) end -= 1;
  let at = view.getUint32(end + 16, true);
  for (let k = view.getUint16(end + 10, true); k > 0; k--) {
    const method = view.getUint16(at + 10, true);
    const size = view.getUint32(at + 20, true);
    const [n, extra, comment] = [28, 30, 32].map((o) => view.getUint16(at + o, true));
    const from = view.getUint32(at + 42, true);
    const name = new TextDecoder().decode(data.subarray(at + 46, at + 46 + n));
    at += 46 + n + extra + comment;
    if (name.startsWith("META-INF") || !/\.(xml|musicxml)$/i.test(name)) continue;
    const start = from + 30 + view.getUint16(from + 26, true) + view.getUint16(from + 28, true);
    const packed = data.slice(start, start + size);
    if (!method) return new TextDecoder().decode(packed);
    return new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text();
  }
  return "";
}
