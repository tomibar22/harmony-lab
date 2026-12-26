import type { Example } from "../lesson";
import { GRACE, GRACE_HE, numbered } from "../tunes";

export const PHRASE: Example[] = [
  { label: "מנגינה", ...numbered(GRACE, [1, 2, 3, 4, 5, 6, 7]), credit: GRACE_HE, note: "הצליל האחרון ארוך. *הרבה שירי עם משאירים בסוף המשפט מקום לנשום*, וכשמנגנים אותם לבד מאוד מפתה לקצר שם. ספרו עד הסוף." },
];
export const HIDDEN: Example[] = [
  { label: "חמש תיבות", ...numbered({ meter: [4, 4], s: "q G4 A4 B4 D5 | q. E5 e D5 q B4 G4 | q. E5 e D5 q B4 G4 | q A4 B4 A4 F#4 | w G4", b: "w G2+D3+B3 | C3+E3+G3 | C3+E3+G3 | D3+F#3+A3 | G2+D3+B3", sig: 1, bpm: 108 }, [1, 2, 2, 3, 4]), note: "חמש תיבות, ונשמעות טבעיות. *התיבה השלישית היא חזרה על השנייה*, ולכן סופרים אותה שוב ״שתיים״. מחקו אותה, ותקבלו ארבע." },
  { label: "שש תיבות", ...numbered({ meter: [4, 4], s: "q G4 A4 B4 D5 | q. E5 e D5 q B4 G4 | q A4 B4 A4 F#4 | w E4 | q A4 B4 A4 F#4 | w G4", b: "w G2+D3+B3 | C3+E3+G3 | D3+F#3+A3 | E3+G3+B3 | D3+F#3+A3 | G2+D3+B3", sig: 1, bpm: 108 }, [1, 2, 3, 4, 3, 4]), note: "הסוף היה אמור להגיע בתיבה הרביעית, והגיע אקורד מינורי. *חוזרים על 3 ו־4 כדי לסיים באמת.* שתי תיבות נוספו, והסיבה ברורה." },
  { label: "שבע תיבות", ...numbered({ meter: [4, 4], s: "w - | q G4 A4 B4 D5 | q. E5 e D5 q B4 G4 | h A4 q G4 A4 | h B4 A4 | h F#4 G4 | w G4", b: "q G2 D3+B3 G2 D3+B3 | w G2+D3+B3 | C3+E3+G3 | D3+F#3+A3 | D3+F#3+A3 | D3+F#3+C4 | G2+D3+B3", sig: 1, bpm: 108 }, [0, 1, 2, 3, null, null, 4]), note: "כאן יש שתי הארכות: תיבת ליווי לפני, *והאטה כתובה* לפני הסוף. הליבה עדיין ארבע תיבות." },
];
