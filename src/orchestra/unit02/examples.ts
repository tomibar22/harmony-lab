import type { Version } from "../lesson";

const open = (inst: string, notes: string, note: string, label: string): Version => {
  const [a, b, c, d] = notes.split(" ");
  return { label, parts: [{ inst, s: `h ${a} ${b} | ${c} ${d} | w ${a}+${b} | ${c}+${d}`, solo: true }], meter: [4, 4], bpm: 72, note };
};

export const TUNING: Version[] = [
  open("vn", "G3 D4 A4 E5", "ארבעה מיתרים בקווינטות, מ־*סול* ועד *מי*. המיתר הגבוה, מי, נשמע הכי מבריק.", "כינור"),
  open("va", "C3 G3 D4 A4", "קווינטה מתחת לכינור: *דו, סול, רה, לה*. שלושת המיתרים העליונים זהים לשלושת התחתונים של הכינור.", "ויולה"),
  open("vc", "C2 G2 D3 A3", "אותם מיתרים כמו בוויולה, *אוקטבה נמוך*.", "צ׳לו"),
  open("cb", "E1 A1 D2 G2", "הקונטרבס מכוון ב*קוורטות*, לא בקווינטות: מי, לה, רה, סול. בקוורטות היד מגיעה ליותר צלילים בלי לזוז, וזה חשוב בכלי כל כך גדול.", "קונטרבס"),
];

const CHORD = { meter: [4, 4] as [number, number], bpm: 60 };
export const DIVISI: Version[] = [
  { label: "צלילים כפולים", ...CHORD, parts: [
      { inst: "vn", name: "כינור I", s: "p w E5+C6" }, { inst: "vn", name: "כינור II", s: "p w G4+E5" },
      { inst: "va", s: "p w C4+G4" }, { inst: "vc", s: "p w C3+G3" }, { inst: "cb", s: "p w C2" }],
    note: "כל נגן מנגן שני צלילים, על שני מיתרים שכנים. כך כל הקבוצה מנגנת את שני הצלילים. *הצליל מלא, אבל מעט מאומץ*, ובפיאנו קשה לשמור על שני מיתרים נקיים." },
  { label: "חלוקה", ...CHORD, parts: [
      { inst: "vn", name: "כינור I א׳", s: "p w C6", players: 0.5 }, { inst: "vn", name: "כינור I ב׳", s: "p w E5", players: 0.5 },
      { inst: "vn", name: "כינור II א׳", s: "p w E5", players: 0.5 }, { inst: "vn", name: "כינור II ב׳", s: "p w G4", players: 0.5 },
      { inst: "va", name: "ויולה א׳", s: "p w G4", players: 0.5 }, { inst: "va", name: "ויולה ב׳", s: "p w C4", players: 0.5 },
      { inst: "vc", name: "צ׳לו א׳", s: "p w G3", players: 0.5 }, { inst: "vc", name: "צ׳לו ב׳", s: "p w C3", players: 0.5 }, { inst: "cb", s: "p w C2" }],
    note: "אותם צלילים, אבל כל קבוצה *מתחלקת לשתיים* (divisi): חצי מהנגנים על הצליל העליון, וחצי על התחתון. כל נגן מנגן צליל אחד, ולכן קל לנגן בשקט ובדיוק. המחיר: בכל צליל יש חצי מהנגנים." },
];

export const SLIDES: Version[] = [
  { label: "גליסנדו", meter: [4, 4], bpm: 60, parts: [{ inst: "vc", s: "mf h C3/ G3 | C3/ C4", solo: true }],
    note: "האצבע מחליקה על המיתר בלי להרים את הקשת, וכל הגבהים שבדרך נשמעים. בתווים: קו ישר בין שני הצלילים, ומעליו *gliss.*" },
  { label: "פורטמנטו", meter: [3, 4], bpm: 66, parts: [{ inst: "vn", s: "mp q A4 h E5/ | q A5 h G5 | q F#5 E5 D5 | h. E5", solo: true }],
    note: "החלקה קטנה ומהירה בדרך לצליל, כמעט כמו זמר. נגנים של תחילת המאה ה־20 עשו את זה הרבה; היום עושים את זה פחות, ובמכוון." },
];
