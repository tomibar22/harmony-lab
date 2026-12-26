import { describe, expect, it } from "vitest";
import { isolateMusic, splitMusic } from "./musicText";

const runs = (t: string) => splitMusic(t).filter((_, i) => i % 2 === 1);

describe("musical runs inside Hebrew text", () => {
  it.each([
    ["הדומיננטה V7/IV נפתרת", ["V7/IV"]],
    ["השהיה 7–6 מעל בס", ["7–6"]],
    ["המהלך I–V–I בדו", ["I–V–I"]],
    ["ספטאקורד vii°7 מוקטן", ["vii°7"]],
  ])("%s", (text, want) => expect(runs(text)).toEqual(want));

  it("leaves plain Hebrew alone", () => {
    expect(runs("הטוניקה היא הבית")).toEqual([]);
    expect(isolateMusic("הטוניקה")).toBe("הטוניקה");
  });

  it("keeps the tail of a chord symbol whole", () => {
    expect(runs("13♯11, בהיר")).toEqual(["13♯11"]);
    expect(runs("קחו 7♭9 והורידו")).toEqual(["7♭9"]);
  });

  it("loses no character", () => {
    const t = "‏I–V7/V–V–I: עקבו אחרי הטנור, 4–3 ואז 9–8";
    expect(splitMusic(t).join("")).toBe(t);
  });
});
