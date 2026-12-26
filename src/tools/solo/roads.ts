/** Progressions that every pianist meets, and four tunes to put over them.
 *  The progressions are common property; three tunes are ours and one is traditional. */

import type { Home } from "./chart";

export type Road = { id: string; name: string; say: string; home: Home; text: string; /** a tune over it, in the home key */ tune?: string; credit?: string };
export type Group = { name: string; roads: Road[] };
const M = (sharps = 0): Home => ({ sharps, mode: "major" });
const m = (sharps = 0): Home => ({ sharps, mode: "minor" });

export const GROUPS: Group[] = [
  {
    name: "מתחילים כאן",
    roads: [
      { id: "251", name: "ii–V–I", home: M(), text: "Dm7 | G7 | Cmaj7 | Cmaj7", say: "ארבע תיבות, אקורד לתיבה. מי שיודע אותן ב־12 סולמות יודע חצי מהרפרטואר." },
      { id: "251fast", name: "ii–V–I בשתי תיבות", home: M(), text: "Dm7 G7 | Cmaj7 | Dm7 G7 | Cmaj7", say: "אותו מהלך, ועכשיו הידיים צריכות לזוז פעמיים בתיבה." },
      { id: "251m", name: "ii–V–i במינור", home: m(), text: "Bm7b5 | E7b9 | Am6 | Am6", say: "החצי מוקטן והדומיננטה עם ♭9 נבנים כמעט מאותם צלילים. שימו לב כמה מעט היד זזה." },
      { id: "1625", name: "I–VI–ii–V", home: M(), text: "Cmaj7 A7b9 | Dm7 G7 | Cmaj7 A7b9 | Dm7 G7", say: "הסיבוב שמחזיר להתחלה. אפשר לנגן אותו בלי סוף, ולכן הוא טוב לתרגול." },
    ],
  },
  {
    name: "סיבובים ומעגלים",
    roads: [
      { id: "3625", name: "iii–VI–ii–V", home: M(-3), text: "Gm7 C7b9 | Fm7 Bb7 | Gm7 C7b9 | Fm7 Bb7 | Ebmaj7 | Ebmaj7", say: "במקום לחזור הביתה מתחילים מהמדיאנטה, והמעגל מתארך." },
      { id: "circle", name: "מעגל הקווינטות במינור", home: m(), text: "Dm7 | G7 | Cmaj7 | Fmaj7 | Bm7b5 | E7b9 | Am6 | Am6", say: "כל דרגות הסולם בזו אחר זו, בס יורד קווינטה ועולה קוורטה. שמונה תיבות שחוזרות באינספור שירים." },
      { id: "chain", name: "שרשרת דומיננטות", home: M(), text: "E7 | E7 | A7 | A7 | D7 | D7 | G7 | G7", say: "אקורד אחד לשתי תיבות. יד שמאל מחליפה מצב באמצע, כדי שלא יישמע שהיא עומדת." },
      { id: "subs", name: "תחליפי טריטון", home: M(), text: "Em7 Eb7 | Dm7 Db7 | Cmaj7 | Cmaj7", say: "הבס יורד בחצאי טונים מהמדיאנטה עד הבית." },
      { id: "thirds", name: "בית, ושלוש טרצות", home: M(), text: "Cmaj7 | Ebmaj7 | Abmaj7 | Dbmaj7", say: "ארבעה אקורדים גדולים, ואף אחד מהם לא דומיננטה. מה שמחבר אותם הוא הצליל שנשאר." },
      { id: "down", name: "ii–V שיורד בטונים", home: M(-2), text: "Cm7 F7 | Bbmaj7 | Bbm7 Eb7 | Abmaj7 | Am7b5 D7b9 | Gm6 | Cm7 F7 | Bbmaj7", say: "כל בית הופך למינור, ונעשה ii של הבית הבא." },
      { id: "dims", name: "מוקטנים מחברים", home: M(-1), text: "Fmaj7 F#dim7 | Gm7 G#dim7 | Am7 D7b9 | Gm7 C7", say: "הבס מטפס בחצאי טונים. האקורד המוקטן הוא גשר, ולא תחנה." },
    ],
  },
  {
    name: "צורות שלמות",
    roads: [
      { id: "blues", name: "בלוז בסי♭", home: M(-2), text: "Bb7 | Eb7 | Bb7 | Fm7 Bb7 | Eb7 | Edim7 | Bb7 | Dm7b5 G7b9 | Cm7 | F7 | Bb7 G7 | Cm7 F7", say: "שתים־עשרה תיבות, עם הכנה לכל תחנה." },
      { id: "bluesm", name: "בלוז במינור", home: m(-3), text: "Cm7 | Cm7 | Cm7 | C7b9 | Fm7 | Fm7 | Cm7 | Cm7 | Ab7 | G7alt | Cm7 | Dm7b5 G7alt", say: "הרבה זמן על כל אקורד. כאן רואים אם יד שמאל יודעת להתחלף בלי שהאקורד התחלף." },
      { id: "rhythm", name: "ריתם, 32 תיבות", home: M(-2), text: "Bb6 G7b9 | Cm7 F7 | Dm7 G7b9 | Cm7 F7 | Fm7 Bb7 | Ebmaj7 Edim7 | Dm7 G7b9 | Cm7 F7 | Bb6 G7b9 | Cm7 F7 | Dm7 G7b9 | Cm7 F7 | Fm7 Bb7 | Ebmaj7 Edim7 | Bb6 F7 | Bb6 | D7 | D7 | G7 | G7 | C7 | C7 | F7 | F7 | Bb6 G7b9 | Cm7 F7 | Dm7 G7b9 | Cm7 F7 | Fm7 Bb7 | Ebmaj7 Edim7 | Bb6 F7 | Bb6", say: "צורת AABA שלמה. שני אקורדים בתיבה כמעט לכל האורך, ובגשר פתאום יש זמן." },
    ],
  },
  {
    name: "עם מנגינה",
    roads: [
      {
        id: "ballad", name: "אחרי הגשם", home: M(-3), credit: "מנגינה מקורית",
        text: "Ebmaj7 | Gm7 C7b9 | Fm7 | Bb7 | Gm7 | C7b9 | Fm7 Bb7 | Eb6",
        tune: "h. G4 q Bb4 | h D5 q C5 Bb4 | h. Ab4 q C5 | h. G5 q F5 | h D5 q F5 D5 | h Db5 q C5 Bb4 | h Ab4 q D5 C5 | w Bb4",
        say: "בלדה של שמונה תיבות. כשיש מנגינה, יד שמאל מתמלאת בדיוק במקום שהמנגינה מחכה.",
      },
      {
        id: "minor", name: "רחוב צדדי", home: m(-1), credit: "מנגינה מקורית",
        text: "Dm7 | Em7b5 A7b9 | Dm7 | Gm7 | Gm7 C7 | Fmaj7 | Em7b5 A7b9 | Dm6",
        tune: "e - F4 A4 D5 q E5 C5 | e D5 Bb4 G4 E4 q C#5 Bb4 | h. A4 q - | e - Bb4 D5 F5 q A5 F5 | e F5 D5 Bb4 G4 q E5 Bb4 | h. A4 q C5 | e Bb4 D5 q G5 C#5 E5 | h. D5 q -",
        say: "מנגינה זזה מעל מהלך במינור. נסו אותה עם בס הולך, ואז עם סטרייד.",
      },
      {
        id: "riff", name: "ריף בפה", home: M(-1), credit: "מנגינה מקורית",
        text: "F7 | Bb7 | F7 | Cm7 F7 | Bb7 | Bdim7 | F7 | Am7b5 D7b9 | Gm7 | C7 | F7 D7b9 | Gm7 C7",
        tune: "e - C5 A4 C5 q Eb5 C5 | e - C5 Ab4 C5 h D5 | e - C5 A4 C5 q Eb5 C5 | h. C5 q - | e - D5 Bb4 D5 q F5 D5 | e - D5 B4 D5 h F5 | e - C5 A4 C5 q Eb5 C5 | h. C5 q - | e - F5 D5 F5 q G5 F5 | e E5 D5 Bb4 G4 h E5 | q C5 A4 q. Eb5 e C5 | h Bb4 q - C5",
        say: "ריף אחד שחוזר, והאקורדים זזים מתחתיו.",
      },
      {
        id: "saints", name: "When the Saints Go Marching In", home: M(-1), credit: "שיר עממי אמריקאי. האקורדים שלנו",
        text: "F6 | F6 | F6 | F6 | F6 | F6 | F6 Dm7 | G7 | C7 | F6 | F7 | Bb6 | Bbm6 | F6 D7b9 | Gm7 C7 | F6",
        tune: "q - F4 A4 Bb4 | w C5 | q - F4 A4 Bb4 | w C5 | q - F4 A4 Bb4 | h C5 A4 | F4 A4 | w G4 | q - A4 A4 G4 | h. F4 q F4 | h A4 q C5 C5 | w Bb4 | h - q A4 Bb4 | h C5 A4 | F4 G4 | w F4",
        say: "כל תו כאן ארוך, ולכן הכול תלוי ביד שמאל. המקום הטבעי של סטרייד.",
      },
    ],
  },
];
export const ROADS: Road[] = GROUPS.flatMap((g) => g.roads);
export const roadOf = (id: string) => ROADS.find((r) => r.id === id);
