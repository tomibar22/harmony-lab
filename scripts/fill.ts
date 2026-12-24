/** Authoring aid: completes the "?" voices in a workbook's data file, in place.
 *
 *    node scripts/fill.cjs 08
 *
 *  Write the outer voices (or any single notes, "." = free) by hand, leave the
 *  rest as "?", and the smoothest legal version is written into the file.
 *  A hunt item gets its planted error the same way: `fix: { a: "?" }` spoils
 *  the alto, "?3" takes the third candidate. */

import { readFileSync, writeFileSync } from "node:fs";
import { VOICES, VoiceName } from "../src/engine/voiceLeading";
import { chordsOf, words } from "../src/workbook/notes";
import { checkFig, checkFigWrite, fixedFig } from "../src/workbook/figLogic";
import { FigHuntItem, FigItem, HuntItem, Item, Music, WorkbookData, WriteItem, checkPassage, checkWrite } from "../src/workbook/tasks";
import { Draft, plantAll, solve } from "./solver";

const open = (s: string | undefined) => !s || /\?|(^|\s)\.(\s|$)/.test(s);

export function fill(path: string, book: WorkbookData) {
  let src = readFileSync(path, "utf8");
  const blocks: Music[] = [];
  const owner: Item[] = [];
  book.exercises.forEach((e) =>
    e.items.forEach((it) => {
      const m = it.kind === "quiz" || it.kind === "open" ? it.music : it;
      if (m && "lines" in m) {
        blocks.push(m);
        owner.push(it);
      }
    })
  );
  const found = [...src.matchAll(/lines: \{[^}]*\}/g)];
  if (found.length !== blocks.length) throw new Error(`${found.length} "lines" in the file, ${blocks.length} in the data`);

  const pieces: { at: number; len: number; text: string }[] = [];
  let failed = 0;
  blocks.forEach((m, i) => {
    const item = owner[i];
    const L = m.lines;
    const name = `${book.exercises.find((e) => e.items.includes(item))!.id} ${m.key.join(" ")} ${m.rn}`;
    const hunt = item.kind === "hunt" ? (item as HuntItem) : null;
    if (!VOICES.some((v) => open(L[v])) && !(hunt?.fix && Object.values(hunt.fix).some((x) => open(x)))) return;
    const extra = m as { sequence?: [number, number]; open?: boolean; rules?: { off?: never[]; on?: never[] } };
    const d: Draft = {
      key: m.key, to: m.to, rn: m.rn, unit: book.unit, sequence: extra.sequence, open: extra.open, off: extra.rules?.off, on: extra.rules?.on,
    };
    for (const v of VOICES) if (L[v] && !L[v].includes("?")) d[v] = L[v];
    try {
      if (hunt?.plant) {
        const [voice, want] = Object.entries(hunt.fix!)[0] as [VoiceName, string];
        const nth = Number(/\?(\d+)/.exec(want)?.[1] ?? 1);
        const hits = plantAll(d, hunt.plant, [voice]);
        const h = hits[Math.min(nth, hits.length) - 1];
        if (!h) throw new Error(`no way to plant ${hunt.plant} in ${voice}`);
        const at = found[i].index!;
        const fixAt = src.indexOf("fix: {", at);
        const fixEnd = src.indexOf("}", fixAt) + 1;
        pieces.push({ at, len: found[i][0].length, text: render(h.lines) });
        pieces.push({ at: fixAt, len: fixEnd - fixAt, text: `fix: { ${voice}: "${h.fix}" }` });
        console.log(`${name}\n   ${nth}/${hits.length} chord ${h.at + 1}: ${h.message}\n   ${voice}: ${h.lines[voice]}  ->  ${h.fix}`);
        return;
      }
      const all = solve(d, 3000);
      const problems = (r: (typeof all)[number]) => {
        const lines = { s: r.s, a: r.a, t: r.t, b: r.b };
        if ("line" in item && "values" in item) {
          const it = { ...(item as FigItem), lines };
          if (it.kind === "fig-write") return checkFigWrite(it, book.unit);
          if (it.kind !== "fig-hunt") return checkFig(it, book.unit);
          const found = checkFig(it, book.unit);
          const asked = found.length === (it.plant ? 1 : 0) && (found[0]?.rule ?? null) === it.plant;
          return [...(asked ? [] : [...found, { chordIndex: -1, rule: "task", message: `not just ${it.plant}` }]), ...(it.plant ? checkFig(fixedFig(it as FigHuntItem), book.unit) : [])];
        }
        return item.kind === "write"
          ? checkWrite({ ...(item as WriteItem), lines }, book.unit, chordsOf(lines), words(m.rn))
          : checkPassage({ ...m, lines }, book.unit);
      };
      const best = all.find((r) => !problems(r).length);
      if (!best) {
        const near = problems(all[0]).map((v) => `${v.chordIndex + 1}:${v.rule} ${v.message}`);
        throw new Error(`nothing clean; the best has ${near.join("; ")}\n     s ${all[0].s}\n     a ${all[0].a}\n     t ${all[0].t}\n     b ${all[0].b}`);
      }
      pieces.push({ at: found[i].index!, len: found[i][0].length, text: render(best) });
      console.log(`${name}\n   s ${best.s}\n   a ${best.a}\n   t ${best.t}\n   b ${best.b}`);
    } catch (e) {
      failed++;
      console.log(`!! ${name}\n   ${(e as Error).message}`);
    }
  });
  pieces.sort((a, b) => b.at - a.at).forEach((p) => (src = src.slice(0, p.at) + p.text + src.slice(p.at + p.len)));
  writeFileSync(path, src);
  console.log(`\n${pieces.length} written, ${failed} left open`);
}

function render(l: { s: string; a: string; t: string; b: string }) {
  const row = `lines: { s: "${l.s}", a: "${l.a}", t: "${l.t}", b: "${l.b}" }`;
  if (row.length < 118) return row;
  const pad = "            ";
  return `lines: {\n${pad}s: "${l.s}",\n${pad}a: "${l.a}",\n${pad}t: "${l.t}",\n${pad}b: "${l.b}",\n          }`;
}
