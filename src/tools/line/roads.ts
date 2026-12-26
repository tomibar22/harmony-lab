/** Progressions to write a line over. They are common property; the words are ours. */

import type { Home } from "../solo/chart";

export type Road = { id: string; name: string; say: string; home: Home; text: string };
const M = (sharps = 0): Home => ({ sharps, mode: "major" });
const m = (sharps = 0): Home => ({ sharps, mode: "minor" });

export const ROADS: Road[] = [
  { id: "251", name: "ii–V–I", home: M(), text: "Dm7 | G7 | Cmaj7 | Cmaj7", say: "תיבה לכל אקורד. יש זמן לשמוע מה כל צליל עושה." },
  { id: "251fast", name: "ii–V–I בשתי תיבות", home: M(-1), text: "Gm7 C7 | Fmaj7 | Gm7 C7 | Fmaj7", say: "האקורד מתחלף כל חצי תיבה, והקו חייב לדעת לאן הוא הולך." },
  { id: "251m", name: "ii–V–i במינור", home: m(-3), text: "Dm7b5 | G7b9 | Cm6 | Cm6", say: "ה־♭9 וה־♭13 של הדומיננטה שייכים כאן לסולם, ולכן המתח נשמע טבעי." },
  { id: "1625", name: "I–VI–ii–V", home: M(-2), text: "Bbmaj7 G7b9 | Cm7 F7 | Bbmaj7 G7b9 | Cm7 F7", say: "סיבוב בלי סוף. שימו לב לצליל שמשתנה בכניסה ל־VI." },
  { id: "circle", name: "מעגל הקווינטות במינור", home: m(-2), text: "Cm7 | F7 | Bbmaj7 | Ebmaj7 | Am7b5 | D7b9 | Gm6 | Gm6", say: "הספטימה של כל אקורד יורדת בצעד אל הטרצה של הבא. זה המסלול הכי קצר מאקורד לאקורד." },
  { id: "down", name: "ii–V שיורד בטונים", home: M(-1), text: "Gm7 C7 | Fmaj7 | Fm7 Bb7 | Ebmaj7", say: "אותו משפט עובר לסולם אחר. אפשר להעביר איתו גם את הרעיון." },
  { id: "blues", name: "בלוז", home: M(-1), text: "F7 | Bb7 | F7 | Cm7 F7 | Bb7 | Bdim7 | F7 | Am7b5 D7b9 | Gm7 | C7 | F7 D7b9 | Gm7 C7", say: "שלושה משפטים של ארבע תיבות. המקומות שכדאי להקדים הם החזרות לטוניקה, בתיבות 7 ו־11." },
  { id: "rhythm", name: "ריתם, שמונה תיבות", home: M(-2), text: "Bb6 G7b9 | Cm7 F7 | Dm7 G7b9 | Cm7 F7 | Fm7 Bb7 | Ebmaj7 Edim7 | Dm7 G7b9 | Cm7 F7", say: "שני אקורדים בתיבה, מהר. אפשר לנגן כל אקורד, ואפשר לשיר סולם אחד מעל כולם." },
];
export const roadOf = (id: string) => ROADS.find((r) => r.id === id);
