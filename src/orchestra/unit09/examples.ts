import type { Version } from "../lesson";
import { moveOctave } from "../engine/arrange";
import { ODE, ODE_HE } from "../tunes";

const LOW = moveOctave(ODE.s.split("|").slice(0, 4).join("|"), -1);
const one = (inst: string, label: string, note: string): Version => ({ label, meter: [4, 4], bpm: 92, credit: ODE_HE, parts: [{ inst, s: `mf ${LOW}` }], note });

export const REEDS: Version[] = [
  one("fl", "חליל", "*שפה*: האוויר נשבר על קצה חד. צליל רך ונושם, בלי עוקץ. כאן החליל באזור הנמוך שלו, ולכן הוא שקט ומעט אפל."),
  one("ob", "אבוב", "*קנה כפול*: שני להבים דקים רועדים זה מול זה. צליל מרוכז, חד ומאנפף, שנשמע תמיד."),
  one("cl", "קלרינט", "*קנה יחיד*: להב אחד רועד מול הפיה. צליל עגול, חלק וגמיש. כאן הוא בדיוק באזור הגרון שלו, החיוור."),
  one("bn", "בסון", "שוב *קנה כפול*, בכלי גדול ונמוך. כאן הוא מנגן גבוה בשבילו: מתוח ומלא הבעה."),
];

const FL = (s: string) => [{ inst: "fl", s }];
export const TONGUE: Version[] = [
  { label: "לגטו", meter: [4, 4], bpm: 96, parts: FL("mf q (G5 A5 B5 C6 | D6 B5 h G5)"), note: "נשיפה אחת, והאצבעות מחליפות צלילים. קשת מעל הצלילים פירושה: *בלי לשון*." },
  { label: "בלשון", meter: [4, 4], bpm: 96, parts: FL("mf q G5 A5 B5 C6 | D6 B5 h G5"), note: "הלשון מתחילה כל צליל מחדש, כמו ההברה ״טו״." },
  { label: "לשון כפולה", meter: [4, 4], bpm: 112, parts: FL("mf s G5 G5 G5 G5 A5 A5 A5 A5 B5 B5 B5 B5 C6 C6 C6 C6 | D6 D6 D6 D6 B5 B5 B5 B5 h G5"), note: "״טו־קו, טו־קו״: הלשון עובדת קדימה ואחורה, ולכן צלילים חוזרים מהירים מאוד אפשריים. בחליל ובחצוצרה זה קל במיוחד." },
  { label: "פלטרצונגה", meter: [4, 4], bpm: 96, parts: FL("[flz] mf q G5 A5 B5 C6 | D6 B5 h G5"), note: "הלשון מגלגלת ״ררר״ בזמן הנשיפה. צליל מרעיד, כמעט פראי. *flz.* מעל התווים. ההקלטה כאן היא קירוב." },
];
