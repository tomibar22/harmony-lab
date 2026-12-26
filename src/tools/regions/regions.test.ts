import { describe, expect, it } from "vitest";
import { bassTone, chroma } from "../../engine/chords";
import { Key, Mode, keyOf } from "../../workbook/pitch";
import { TOUR } from "../piano/drills";
import { read } from "../piano/engine";
import { Region, regionsOf, sharedTones } from "./map";
import { clean, travel, waysBetween } from "./ways";
import { chordHe, tellPair, tellWay, workAt } from "./words";

const tonic = (k: Key) => chroma({ ...k.tonic, octave: 4 });
const at = (sharps: number, mode: Mode) => {
  const home = keyOf(sharps, mode);
  const all = regionsOf(home);
  return { home, all, get: (roman: string) => all.find((r) => r.roman === roman)! };
};
const names = (rs: Region[]) => rs.map((r) => r.key.nameHe).sort();

describe("the map", () => {
  it.each(TOUR)("holds every key once around $sharps $mode, no two on one spot", ({ sharps, mode }) => {
    const { all } = at(sharps, mode);
    expect(all).toHaveLength(24);
    expect(new Set(all.map((r) => `${r.x},${r.y}`)).size).toBe(24);
    expect(new Set(all.map((r) => `${tonic(r.key)}${r.mode}`)).size).toBe(24);
    const home = all.filter((r) => r.ring === 0);
    expect(home.map((r) => r.key.nameHe)).toEqual([keyOf(sharps, mode).nameHe]);
    expect([home[0].x, home[0].y]).toEqual([0, 0]);
    expect(all.filter((r) => r.ring === 1)).toHaveLength(5);
  });
  it("puts fifths above, and the relative and the like-named key at the sides", () => {
    const { get } = at(0, "major");
    expect([get("V").x, get("V").y]).toEqual([0, 1]);
    expect([get("IV").x, get("IV").y]).toEqual([0, -1]);
    expect([get("vi").x, get("vi").y]).toEqual([-1, 0]);
    expect([get("i").x, get("i").y]).toEqual([1, 0]);
    const minor = at(0, "minor");
    expect([minor.get("III").x, minor.get("III").y]).toEqual([1, 0]);
    expect([minor.get("I").x, minor.get("I").y]).toEqual([-1, 0]);
  });
  it("knows the neighbours of C major and of A minor", () => {
    expect(names(at(0, "major").all.filter((r) => r.ring === 1))).toEqual(["לה מינור", "מי מינור", "סול מז'ור", "פה מז'ור", "רה מינור"].sort());
    expect(names(at(0, "minor").all.filter((r) => r.ring === 1))).toEqual(["דו מז'ור", "מי מינור", "סול מז'ור", "פה מז'ור", "רה מינור"].sort());
  });
  it("spells a region by its degree", () => {
    const { get } = at(-3, "major");
    expect(get("♭VI").key.nameHe).toBe("דו♭ מז'ור");
    expect(get("iv").key.nameHe).toBe("לה♭ מינור");
    expect(at(0, "major").get("♯IV").key.nameHe).toBe("פה♯ מז'ור");
  });
  it("counts the tones two keys share", () => {
    expect(sharedTones(keyOf(0, "major"), keyOf(1, "major"))).toHaveLength(6);
    expect(sharedTones(keyOf(0, "major"), keyOf(0, "minor"))).toHaveLength(7);
    expect(sharedTones(keyOf(0, "major"), keyOf(6, "major"))).toHaveLength(2);
    expect(tellPair(keyOf(0, "major"), keyOf(0, "minor"))).toBe("כל שבעת הצלילים משותפים.");
  });
});

describe("the ways", () => {
  const HOMES: [number, Mode][] = [[0, "major"], [0, "minor"], [-3, "major"], [4, "minor"], [6, "major"], [-6, "minor"]];
  it.each(HOMES)("lead from %i %s to every region and home again, and can be played", (sharps, mode) => {
    const { home, all } = at(sharps, mode);
    for (const r of all.filter((x) => x.ring)) {
      const ways = waysBetween(home, r.key);
      expect(ways.length, r.key.nameHe).toBeGreaterThan(0);
      expect(ways.length).toBeLessThanOrEqual(5);
      expect(new Set(ways.map((w) => w.out)).size).toBe(ways.length);
      for (const w of ways) {
        const [a, b] = [read(w.out, [home])[0].spec, read(w.into, [r.key])[0].spec];
        expect(chroma(bassTone(a))).toBe(chroma(bassTone(b)));
        expect([...new Set(a.tones.map(chroma))].sort()).toEqual([...new Set(b.tones.map(chroma))].sort());
        expect(tellWay(w, home, r.key)).not.toMatch(/undefined|NaN/);
      }
      const j = travel([{ key: home }, { key: r.key }, { key: home }])!;
      expect(j, r.key.nameHe).toBeTruthy();
      expect(clean(j), r.key.nameHe).toBe(true);
      expect(j.at[0]).toBe(0);
      expect(j.at[j.at.length - 1]).toBe(2);
      expect(chroma(j.steps[j.steps.length - 1].spec.tones[0])).toBe(tonic(home));
    }
  }, 30000);
  it("prefer a chord that belongs to both keys, and say what kind of door it is", () => {
    const [C, G, Ab, Fs] = [keyOf(0, "major"), keyOf(1, "major"), keyOf(-4, "major"), keyOf(6, "major")];
    expect(waysBetween(C, G)[0]).toMatchObject({ out: "vi", into: "ii", kind: "common" });
    expect(waysBetween(C, Ab)[0]).toMatchObject({ out: "iv", into: "vi", kind: "shade" });
    expect(waysBetween(C, Fs).some((w) => w.kind === "enharmonic")).toBe(true);
    expect(waysBetween(C, Fs).some((w) => w.kind === "common")).toBe(false);
  });
  it("go through four regions without a break", () => {
    const { home, get } = at(0, "major");
    const keys = ["♭VI", "♭II", "vi", "III"].map((x) => get(x).key);
    const j = travel([{ key: home }, ...keys.map((key) => ({ key })), { key: home }])!;
    expect(clean(j)).toBe(true);
    expect([...new Set(j.at)]).toEqual([0, 1, 2, 3, 4, 5]);
    // every region is left from its own tonic, unless the tonic is the door
    keys.forEach((k, n) => {
      const mine = j.steps.filter((_, i) => j.at[i] === n + 1);
      expect(chroma(mine[mine.length - 1].spec.tones[0])).toBe(tonic(k));
    });
  });
});

describe("words", () => {
  it("call chords by their names", () => {
    const C = [keyOf(0, "major")];
    const he = (l: string) => chordHe(read(l, C)[0].spec);
    expect(["I", "ii6", "V7", "vii°7", "iv", "Ger65"].map(he)).toEqual(["דו מז'ור", "רה מינור", "סול ספט", "סי מוקטן, ארבעה צלילים", "פה מינור", "סקסטה מוגדלת על לה♭"]);
  });
  it("point to pieces only where a region has one", () => {
    const { home, get } = at(0, "major");
    expect(workAt(home, get("III"))).toMatch(/ולדשטיין/);
    expect(workAt(home, get("♯IV"))).toBeUndefined();
  });
});
