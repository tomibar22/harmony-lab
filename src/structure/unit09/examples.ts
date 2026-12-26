import type { Peeled } from "../lesson";

/** Away for two bars, and never gone. */
export const STATION: Peeled[] = [
  {
    label: "תחנה על V", start: 0, tonic: "F", sig: -1, meter: [4, 4], bpm: 88,
    s: "h A4 A4 | G4 A4 | B4 C5 | Bb4 G4 | w F4", a: "h F4 F4 | E4 D4 | D4 E4 | E4 E4 | w C4", t: "h A3 A3 | C4 A3 | G3 G3 | G3 Bb3 | w A3", b: "h F3 D3 | E3 F3 | G3 C3 | C3 C3 | w F2",
    deep: { s: "0 1 | 0 2 | 2 1 | 2 1 | 0", b: "0 1 | 2 2 | 2 0 | 1 1 | 0" }, roots: "0:I 1:vi | 2:V6 2:vi6 | 2:V/V 0:V | 1:V7 . | 0:I",
    note: "בתיבה השלישית הגענו לדו מז'ור עם קדנצה משלו. ובכל זאת, בשלד דו הוא V, ו־V הולך הביתה.",
  },
];

/** The same road in the light of the minor. */
export const COLOURS: Peeled[] = [
  { label: "iv במז'ור", start: 0, tonic: "Bb", sig: -2, meter: [4, 4], bpm: 72, s: "h D5 Eb5 | Eb5 D5 | w C5 | Bb4", a: "h F4 G4 | Gb4 F4 | w F4 | D4", t: "h Bb3 Bb3 | Bb3 Bb3 | w A3 | Bb3", b: "h Bb2 Eb3 | Eb3 Bb2 | w F3 | Bb2", deep: { s: "0 1 | 1 1 | 0 | 0", b: "0 1 | 1 1 | 0 | 0" }, roots: "0:I 1:IV | 1:iv 1:I | 0:V | 0:I", note: "צליל אחד השתנה: סול ירד לסול♭. אותו מקום בדרך, אור אחר." },
  { label: "♭VI במז'ור", start: 0, tonic: "D", sig: 2, meter: [4, 4], bpm: 72, s: "h F#5 F5 | q E5 E5 h D5", a: "h D5 D5 | q Bb4 A4 h F#4", t: "h A3 D4 | q D4 C#4 h D4", b: "h D3 Bb2 | q G2 A2 h D3", deep: { s: "0 1 | 1 0 0", b: "0 1 | 1 0 0" }, roots: "0:I 1:♭VI | 1:iiø65 0:V 0:I", note: "למעלה פה♯, פה, מי, רה. אקורד רחוק מאוד, וצעדים קטנים מאוד. סי♭ נשאר גם באקורד שאחריו, ורק אז יורד ללה." },
  { label: "♭II במינור", start: 0, tonic: "B", ends: "free", sig: 2, meter: [4, 4], bpm: 72, s: "h D5 C5 | q B4 A#4 h B4", a: "h B4 G4 | q F#4 F#4 h F#4", t: "h F#4 E4 | q D4 C#4 h D4", b: "h B2 E3 | q F#3 F#3 h B2", deep: { s: "0 0 | 1 1 0", b: "0 1 | 0 1 0" }, roots: "0:i 1:♭II6 | 1:i64 0:V 0:i", note: "האקורד הנפוליטני. דו♯ ירד לדו, חצי טון מעל הבית. הבס שלו הוא מי, בדיוק כמו ב־ii6 רגיל, ולכן הוא מוביל אל V." },
];

/** Every bar a key, all of them one road. */
export const CHOPIN: Peeled[] = [
  {
    label: "שופן", credit: "פ. שופן, פרלוד בדו מינור, אופ. 28 מס' 20, תיבות 1–4", start: 2, ends: "free", tonic: "C", sig: -3, meter: [4, 4], bpm: 46, excerpt: true, clefs: ["treble", "bass"],
    s: "q G4+Eb4 Ab4+Eb4 e. G4+Eb4 s F4+D4 q Eb4+C4 | q Eb4+C4 F4+Db4 e. Eb4+C4 s Db4+Bb3 q C4+Ab3 | q D4+B3 E4+C4+Bb3 e. G4 s F4 q Eb4+C4 | q D4+C4 G4+D4 e. B4 s A4 q G4+D4",
    a: "q C4+G3 C4+Ab3 B3+G3 G3+Eb3 | q Ab3+Eb3 Ab3+F3 G3+Eb3+Db3 Eb3+C3 | q F3+D3 G3+E3 C4+Ab3 G3 | q F#3 B3+G3 F#4+D4+C4 B3",
    b: "q C3+C2 F2+F1 G2+G1 C3+G2+C2 | q Ab2+Ab1 Db2+Db1 Eb2+Eb1 Ab2+Ab1 | q G2+G1 C2+C1 F2+F1 C3+C2 | q D3+A2+D2 G2+G1 D2+D1 G2+G1",
    deep: { s: "1 3 2 3 0 | 1H 2 2 3 2 | 3 3 3 1 2 | 0 1 2 3 2", b: "0 2 2 2 | 1 3 3 2 | 3 3 1 2 | 2 1 2 0" },
    roots: "0:i 2:iv7 . 2:V7 2:i | 1:VI 3:♭II . 3:V7/VI 2:VI | 3:V7 3:V7/iv 1:iv . 2:i | 2:V7/V 1:V . 2:V7/V 0:V",
    note: "כל תיבה היא קדנצה קטנה של מישהו אחר: דו מינור, לה♭ מז'ור, פה מינור, סול מז'ור. הבסים שמובילים אותן הם דו, לה♭, פה, סול. ארבע תיבות, משפט אחד מ־i אל V.",
  },
];
