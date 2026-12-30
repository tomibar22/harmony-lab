import type { Version } from "../lesson";

const times = (n: number, s: string) => Array.from({ length: n }, () => s).join(" ");

export const HARMS: Version[] = [
  { label: "רגיל", meter: [4, 4], bpm: 60, parts: [{ inst: "vc", s: "p h A4 E5 | w A5", solo: true }], note: "שלושה צלילים גבוהים של צ׳לו, לחוצים כרגיל. הצליל מלא, עם ויברטו." },
  { label: "צלילים עיליים", meter: [4, 4], bpm: 60, parts: [{ inst: "vc", s: "[harm] p h A4 E5 | w A5", solo: true }], note: "אותם צלילים, כצלילים עיליים טבעיים של מיתר לה: נוגעים בחצי, בשליש וברבע של המיתר. *צליל טהור, שקוף וקריר*, כמעט בלי ויברטו. מעל הצליל: עיגול קטן." },
];

export const SHAKES: Version[] = [
  { label: "טרמולו של קשת", meter: [4, 4], bpm: 60, parts: [{ inst: "vn", name: "כינורות", s: "[trem] p w G4+B4 | B4+D5" }], note: "צליל אחד (או שניים), והקשת רועדת עליו." },
  { label: "טרמולו של אצבעות", meter: [4, 4], bpm: 60, parts: [{ inst: "vn", name: "כינורות", s: `p s ${times(8, "G4 B4")} | ${times(8, "B4 D5")}` }], note: "קשת אחת ארוכה, והאצבע מתחלפת במהירות בין *שני צלילים*. בתווים: שני הצלילים, וקווים ביניהם. נשמע רך ומרפרף." },
  { label: "טריל", meter: [4, 4], bpm: 60, parts: [{ inst: "vn", name: "כינורות", s: `mp t ${times(16, "A4 B4")} | w A4` }], note: "שני צלילים צמודים, שנייה אחת זה מזה, מהר ככל האפשר. בתווים: *tr* מעל הצליל התחתון." },
];

export const SCORDATURA: Version[] = [
  { label: "סקורדטורה", meter: [3, 4], bpm: 132, parts: [{ inst: "vn", s: "f q A4+Eb5 - - | A4+Eb5 - - | A4+Eb5 - A4+Eb5 | h. A4+Eb5", solo: true }],
    note: "הכינור הסולן מכוון את מיתר מי *חצי טון נמוך*, למי במול. עכשיו שני מיתרים פתוחים יחד נותנים *טריטון*, המרווח של השטן, בלי שום אצבע. זה הרעיון של סן־סנס ב״מחול המוות״." },
];
