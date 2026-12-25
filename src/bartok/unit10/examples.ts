import type { Example } from "../lesson";

const V = { meter: [4, 4] as [number, number], bpm: 104 };

export const THREE: Example[] = [
  { label: "1:2", ...V, s: "q C4 Db4 Eb4 E4 | F#4 G4 A4 Bb4 | h C5 C5", is: [{ rule: "scale", tonic: "C", scale: "octatonic" }], note: "חצי טון, טון, חצי טון, טון. שמונה צלילים. נגני ג'ז מכירים אותו כסולם דימינישד." },
  { label: "1:3", ...V, s: "q C4 Db4 E4 F4 | G#4 A4 h C5", is: [{ rule: "scale", tonic: "C", scale: "hexaSymmetric" }], note: "חצי טון וטרצה קטנה. שישה צלילים, וצבע כמעט מזרחי." },
  { label: "1:5", ...V, s: "q C4 C#4 F#4 G4 | h C5 C4", is: [{ rule: "scale", tonic: "C", scale: "oneFive" }], note: "חצי טון וקוורטה. ארבעה צלילים בלבד. קרים וחשופים." },
];

export const INSIDE: Example[] = [
  { label: "מתוך 1:2", meter: [4, 4], s: "h E4+G4+C5+Eb5 G4+Bb4+Eb5+Gb5 | A#4+C#5+F#5+A5 C#5+E5+A5+C6", b: "h C3 Eb3 | F#2 A2", bpm: 66, is: [{ rule: "kinds", are: ["majmin"] }, { rule: "scale", tonic: "C", scale: "octatonic" }, { rule: "fn", tonic: "C", are: ["T", "T", "T", "T"] }], note: "ארבעה אקורדי מז'ור־מינור על דו, מי♭, פה♯ ולה. כולם על ציר אחד, וכולם מתוך אותם שמונה צלילים." },
  { label: "מתוך 1:3", meter: [4, 4], s: "h C5+F5+A5 C5+F5+Ab5 | C#5+E5+A5 C5+E5+A5 | w C#5+F5+G#5", b: "h F2+C3 F2+C3 | A2+E3 A2+E3 | w C#3+G#3", bpm: 72, is: [{ rule: "kinds", are: ["Mm"] }, { rule: "scale", tonic: "C", scale: "hexaSymmetric" }], note: "פה מז'ור, פה מינור, לה מז'ור, לה מינור ודו♯ מז'ור. שלושה שורשים במרחק טרצה גדולה." },
  { label: "מתוך 1:5", meter: [4, 4], s: "h - C#5+F#5 | w C#5+F#5", b: "h C3+G3 C3+G3 | w C3+G3", bpm: 66, is: [{ rule: "scale", tonic: "C", scale: "oneFive" }], note: "קווינטה למטה וקוורטה למעלה, במרחק חצי טון זו מזו. שני בתים שלא מוותרים." },
];

export const SPIN: Example[] = [
  { label: "5 למטה, 2 למעלה", meter: [4, 4], s: "q C6 G5 A5 E5 | F#5 C#5 Eb5 Bb4 | w C5", bpm: 104, is: [{ rule: "moves", semis: [5, 2] }, { rule: "scale", tonic: "C", scale: "octatonic" }], note: "שני תאים שחוזרים. הצלילים בפעמות החזקות הם דו, לה, פה♯ ומי♭: המנגינה יורדת על ציר הטוניקה, ומשלימה את מודל 1:2." },
  { label: "8 למעלה, 5 למטה", meter: [4, 4], s: "q C4 Ab4 Eb4 B4 | F#4 D5 A4 F5 | w C5", bpm: 104, is: [{ rule: "moves", semis: [8, 5] }], note: "אותו רעיון בתאים גדולים יותר. גם כאן כל צעד שני נוחת על הציר, והפעם בעלייה: דו, מי♭, פה♯, לה." },
];

export const ROLES: Example[] = [
  {
    label: "שלושה מודלים, קדנצה אחת",
    meter: [4, 4],
    s: "e F4 Gb4 Ab4 A4 B4 C5 D5 Eb5 | E5 D5 C#5 B4 Bb4 Ab4 G4 F4 | w E4+G4+C5",
    b: "w F2+C3+A3 | G2+D3+B3 | C3+G3",
    bpm: 84,
    words: ["S", "", "", "", "", "", "", "", "D", "", "", "", "", "", "", "", "T"],
    is: [{ rule: "moves", semis: [1, 2], voices: ["s"], cols: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] }, { rule: "kinds", are: ["M"], cols: [0, 16] }],
    note: "יש רק שלושה סולמות 1:2 שונים, אחד לכל ציר. על פה הוא ציר הסובדומיננטה, על סול ציר הדומיננטה. המנגינה כרומטית, והתפקידים ישנים ומוכרים.",
  },
];
