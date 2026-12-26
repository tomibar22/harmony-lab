/** Melodies of the public domain that several lessons return to. */
import { Music, readMusic } from "../twentieth/engine/music";

export const TWINKLE: Music = { meter: [2, 4], s: "q C5 C5 | G5 G5 | A5 A5 | h G5 | q F5 F5 | E5 E5 | D5 D5 | h C5", bpm: 92 };
export const TWINKLE_HE = "״אה, אומר לכם אמא״, שיר עם צרפתי מן המאה ה־18";
export const GREENSLEEVES: Music = { meter: [6, 8], s: "e A4 | q C5 e D5 e. E5 s F5 e E5 | q D5 e B4 e. G4 s A4 e B4 | q C5 e A4 e. A4 s G#4 e A4 | q B4 e G#4 q E4", bpm: 60 };
export const GREENSLEEVES_HE = "Greensleeves, שיר אנגלי מן המאה ה־16, תחילת הבית";
export const JESU: Music = { sig: 1, meter: [9, 8], s: "e - G4 A4 B4 D5 C5 C5 E5 D5 | D5 G5 F#5 G5 D5 B4 G4 A4 B4 | C5 D5 E5 D5 C5 B4 A4 B4 G4", bpm: 72, excerpt: true };
export const JESU_HE = "י״ס באך, הכורל האחרון מתוך הקנטטה BWV 147, תחילת קו האבובים";
export const GRACE: Music = { sig: 1, meter: [3, 4], s: "q D4 | h G4 e B4 G4 | h B4 q A4 | h G4 q E4 | h D4 q D4 | h G4 e B4 G4 | h B4 q A4 | h D5", bpm: 84 };
export const GRACE_HE = "Amazing Grace, המנגינה New Britain, המאה ה־19";
export const ODE: Music = { sig: 2, meter: [4, 4], s: "q F#4 F#4 G4 A4 | A4 G4 F#4 E4 | D4 D4 E4 F#4 | q. F#4 e E4 h E4 | q F#4 F#4 G4 A4 | A4 G4 F#4 E4 | D4 D4 E4 F#4 | q. E4 e D4 h D4", bpm: 112 };
export const ODE_HE = "בטהובן, סימפוניה מס׳ 9, הנושא של ההימנון לשמחה";
export const HAYDN: Music = { meter: [2, 4], s: "e C5 C5 E5 E5 | G5 G5 q E5 | e F5 F5 D5 D5 | B4 B4 q G4 | e C5 C5 E5 E5 | G5 G5 q C6 | e C6 C6 F#5 F#5 | q G5 G4+B4+D5+G5", b: "h _ | _ | _ | _ | _ | _ | _ | q _ G2+D3+G3", bpm: 72 };
export const HAYDN_HE = "היידן, סימפוניה מס׳ 94, ״ההפתעה״, הנושא של הפרק השני עם האקורד הפתאומי";
export const MOZART40: Music = { sig: -2, meter: [2, 2], s: "e Eb5 D5 | q D5 e Eb5 D5 q D5 e Eb5 D5 | q D5 Bb5 - e Bb5 A5 | q G5 e G5 F5 q Eb5 e Eb5 D5 | q C5 C5 -", bpm: 200 };
export const MOZART40_HE = "מוצרט, סימפוניה מס׳ 40, תחילת הנושא של הפרק הראשון. קו הכינורות בלבד";
export const PROMENADE: Music = { sig: -2, meters: [[5, 4], [6, 4]], s: "q G4 F4 Bb4 e C5 F5 q D5 | e C5 F5 q D5 Bb4 C5 G4 F4", bpm: 104, excerpt: true };
export const PROMENADE_HE = "מוסורגסקי, ״תמונות בתערוכה״, שתי התיבות הראשונות של הטיול";

/** Numbers over the first moment of every whole bar, for counting bars as if they were beats. */
export function numbered(m: Music, list: (number | string | null)[]): Music {
  const r = readMusic(m);
  const words: (string | null)[] = r.onsets.map(() => null);
  const pickup = r.bars && m.meter && r.bars[0] < (m.meter[0] * 4) / m.meter[1] - 1e-6 ? 1 : 0;
  let t = 0;
  r.bars!.forEach((len, i) => {
    const c = r.onsets.findIndex((o) => Math.abs(o - t) < 1e-6);
    const n = list[i - pickup];
    if (i >= pickup && c >= 0 && n !== null && n !== undefined) words[c] = String(n);
    t += len;
  });
  return { ...m, words };
}
