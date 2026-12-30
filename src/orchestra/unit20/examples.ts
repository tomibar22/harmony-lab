import type { Version } from "../lesson";
import { moveOctave } from "../engine/arrange";
import { ODE, ODE_HE } from "../tunes";

const TUNE = ODE.s.split("|").slice(0, 4).join("|");
const v = (label: string, parts: { inst: string; oct: number; name?: string }[], note: string, dyn = "f"): Version => ({
  label, meter: [4, 4], bpm: 92, sig: 2, credit: ODE_HE, note, parts: parts.map((p) => ({ inst: p.inst, ...(p.name && { name: p.name }), s: `${dyn} ${moveOctave(TUNE, p.oct)}` })),
});

export const UNISON: Version[] = [
  v("אוניסון", [{ inst: "fl", oct: 0 }, { inst: "ob", oct: 0 }, { inst: "cl", oct: 0 }, { inst: "vn", oct: 0 }], "חליל, אבוב, קלרינט וכינורות על *אותם צלילים בדיוק*. הצבעים מתמזגים לצבע חדש, אבל המנעד צר: זה נשמע מרוכז, לא גדול."),
  v("אוקטבות", [{ inst: "picc", oct: 1 }, { inst: "fl", oct: 0 }, { inst: "vn", oct: 0 }, { inst: "va", oct: -1 }, { inst: "vc", oct: -2 }, { inst: "cb", oct: -3 }], "אותו קו, *בארבע אוקטבות*: מהפיקולו ועד הקונטרבס. עכשיו הוא נשמע ענק, אף שאין בו אף אקורד."),
  v("בלי אמצע", [{ inst: "picc", oct: 1 }, { inst: "fl", oct: 0 }, { inst: "cb", oct: -3 }, { inst: "tba", oct: -3 }], "רק האוקטבות הקיצוניות, גבוה מאוד ונמוך מאוד, ו*חור באמצע*. נשמע ריק ומוזר. לפעמים זה בדיוק מה שרוצים, אבל לרוב האמצע הוא מה שנותן לטוטי גוף."),
];
