import type { BeatExample } from "../lesson";
import { SON } from "../engine/patterns";

const BASE = "x..x ..x. x.x. x...";
export const TALK: BeatExample[] = [
  { label: "אותו דבר, וסוף אחר", play: `${BASE} | x..x ..x. x.x. x.xx`, bpm: 84, ways: ["grid", "staff"], note: "שתי תיבות כמעט זהות. *רק הסוף השתנה*, ולכן הוא נשמע. זו הווריאציה הכי פשוטה, והכי שימושית." },
  { label: "גוף זהה, התחלה חסרה", play: `${BASE} | ...x ..x. x.x. x...`, bpm: 84, ways: ["grid", "staff"], note: "בפעם השנייה ״אחת״ שותקת. *ההקשה שמחכים לה היא זו ששווה להוציא.*" },
  { label: "שתי פעולות", play: `${BASE} | X..o ..x. X.o. x.xx`, bpm: 80, ways: ["grid", "staff"], note: "הדגשות, קולות וקדמה. *עדיין אותו דפוס*, כי מקומות ההקשות נשארו." },
];
export const SOLO: BeatExample[] = [
  { label: "שמונה תיבות", play: [`${SON} | ${SON}`, `${SON} | x..o ..x. ..o. x...`, "x... ..x. .... x... | x..x ..x. ..x. x.xx", "x..x ..x. x..x ..x. | x..x ...x ..x. xxx"].join(" | "), bpm: 84, ways: ["grid", "staff"], session: { bars: 8, lead: 0, silent: [] }, note: "שמונה תיבות, ורק חומר אחד: *פעמיים כמו שהוא, קולות, ריווח, קדמה, חזרה על קטע, הזזה וטריולה.* זה כבר סולו." },
];
