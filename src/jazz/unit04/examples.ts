import type { Example } from "../lesson";

const C = { meter: [4, 4] as [number, number], bpm: 72 };
const OK = [{ rule: "fits" as const }, { rule: "guide" as const }];

export const FORMS: Example[] = [
  { label: "פריסה A", ...C, b: "h F3+A3+C4+E4 F3+A3+B3+E4 | w E3+G3+B3+D4", changes: "Dm9 G13 | Cmaj9", is: [...OK, { rule: "member", at: "low", are: ["3", "7", "3"] }], note: "מתחילים מ־3: ‏3, ‏5, ‏7, ‏9. בדומיננטה 13 באה במקום הקווינטה, וכך זז רק צליל אחד." },
  { label: "פריסה B", ...C, b: "h C3+E3+F3+A3 B2+E3+F3+A3 | w B2+D3+E3+G3", changes: "Dm9 G13 | Cmaj9", is: [...OK, { rule: "member", at: "low", are: ["7", "3", "7"] }], note: "מתחילים מ־7: ‏7, ‏9, ‏3, ‏5. אותם צלילים בדיוק, בסדר הפוך. ליד דו מז'ור היא יושבת נמוך מדי, אבל בסולם גבוה יותר היא תהיה הנוחה." },
  { label: "עם בס", ...C, clefs: ["bass", "bass"], s: "h F3+A3+C4+E4 F3+A3+B3+E4 | w E3+G3+B3+D4", b: "h D2 G2 | w C2", changes: "Dm9 G13 | Cmaj9", is: OK, note: "כך זה נשמע כשיש נגן בס, או כשיד ימין של מישהו אחר מנגנת אותו. רק עכשיו האוזן בטוחה מה השורש." },
];

export const PLACE: Example[] = [
  { label: "דו: A", ...C, clefs: ["bass", "bass"], s: "h F3+A3+C4+E4 F3+A3+B3+E4 | w E3+G3+B3+D4", b: "h D3 G2 | w C3", changes: "Dm9 G13 | Cmaj9", is: OK, note: "הצליל התחתון ליד פה, והעליון ליד מי. בערך כאן נמצא האזור הטוב." },
  { label: "פה: B", ...C, sig: -1, clefs: ["bass", "bass"], s: "h F3+A3+Bb3+D4 E3+A3+Bb3+D4 | w E3+G3+A3+C4", b: "h G2 C3 | w F2", changes: "Gm9 C13 | Fmaj9", is: OK, note: "בפה מז'ור פריסה A הייתה מתחילה על סי♭ ומטפסת גבוה. B נשארת בדיוק באותו אזור." },
  { label: "סי♭: A", ...C, sig: -2, clefs: ["bass", "bass"], s: "h Eb3+G3+Bb3+D4 Eb3+G3+A3+D4 | w D3+F3+A3+C4", b: "h C3 F2 | w Bb2", changes: "Cm9 F13 | Bbmaj9", is: OK, note: "טון אחד מתחת לדו, ואותה פריסה. שישה סולמות נוחים ב־A, ושישה ב־B." },
];

export const MINOR: Example[] = [
  { label: "פריסה A", ...C, sig: -3, clefs: ["bass", "bass"], s: "h F3+Ab3+C4+D4 F3+Ab3+B3+Eb4 | w Eb3+G3+A3+D4", b: "h D3 G2 | w C3", changes: "Dm7b5 G7alt | Cm6", is: OK, note: "ב־m7♭5 משאירים את השורש למעלה. ב־alt יש ♭9 ו־♭13. שימו לב לקול העליון: רה, מי♭, רה." },
  { label: "פריסה B", ...C, sig: -1, clefs: ["bass", "bass"], s: "h G3+A3+C4+Eb4 F#3+Bb3+C4+Eb4 | w E3+A3+Bb3+D4", b: "h A2 D3 | w G2", changes: "Am7b5 D7alt | Gm6", is: OK, note: "אותו רעיון בסול מינור, מהספטימה." },
  { label: "ציור אחד, שני אקורדים", ...C, clefs: ["bass", "bass"], s: "w Bb3+D4+E4+A4 | Bb3+D4+E4+A4", b: "w C3 | Gb2", changes: "C13 | Gb7alt", is: [{ rule: "fits" }], note: "ארבעת הצלילים זהים, והבס זז בטריטון. מעל דו זה 13, ומעל סול♭ זה alt. זו תגלית חשובה, ויחידה 5 כולה עליה." },
];
