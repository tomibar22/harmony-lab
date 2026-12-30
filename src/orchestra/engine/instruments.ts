/** The instruments of the orchestra: what they are called, where they sound, how they are written.
 *  All pitches here are MIDI numbers of the sounding pitch (concert). No UI here. */

export type Family = "strings" | "plucked" | "winds" | "brass" | "perc" | "keys" | "voice";

export type Clef = "treble" | "alto" | "tenor" | "bass" | "percussion";

/** A part of an instrument's range with a character of its own. */
export type Register = { from: number; to: number; name: string; says: string };

/** What a part can ask of its player, beyond a plain note. */
export type Art =
  | "arco" | "pizz" | "trem" | "pont" | "tasto" | "sord" | "legno" | "harm" | "spicc"
  | "flz" | "mute" | "stopped" | "open";

export type Instrument = {
  id: string;
  he: string;
  en: string;
  /** the short name at the side of a score */
  short: string;
  family: Family;
  /** written above sounding: the interval as [diatonic steps, semitones]. [1, 2] is a B♭ instrument. */
  writes?: [number, number];
  /** what the transposition is called: "B♭", "F", "8vb" */
  inKey?: string;
  /** clefs in the order the part changes to them as it climbs; the change is at the written pitch given */
  clefs: Clef[];
  /** where the next clef takes over, in written MIDI (one fewer than clefs) */
  clefAt?: number[];
  /** two staves, as a piano */
  grand?: true;
  /** the range every orchestral player has */
  safe: [number, number];
  /** and how far a fine player goes */
  edge: [number, number];
  registers: Register[];
  /** the folder of its sound in src/orchestra/sounds, by way of playing */
  sound: Partial<Record<"arco" | "pizz" | "trem" | "solo" | "mute", string>> & { arco: string };
  /** how loud it is at mf in its middle, in dB against a section of violins; and how wide its dynamics are */
  power: number;
  range: number;
  /** the open strings, low to high */
  strings?: number[];
  arts?: Art[];
  /** a drum without pitch: the name of its sound in sounds/drums. Its part is written on one line. */
  drum?: string;
};

const STRING_ARTS: Art[] = ["arco", "pizz", "trem", "pont", "tasto", "sord", "legno", "harm", "spicc"];

export const INSTRUMENTS: Instrument[] = [
  // ——— strings ———
  {
    id: "vn", he: "כינור", en: "Violin", short: "Vn.", family: "strings", clefs: ["treble"],
    safe: [55, 96], edge: [55, 103], strings: [55, 62, 69, 76],
    registers: [
      { from: 55, to: 61, name: "מיתר סול", says: "כהה, חם ודחוס. נשמע כמו ויולה גבוהה." },
      { from: 62, to: 68, name: "מיתר רה", says: "רך ועגול, האזור הכי צנוע של הכינור." },
      { from: 69, to: 75, name: "מיתר לה", says: "שר, פתוח ובהיר. כאן נמצאות רוב המנגינות." },
      { from: 76, to: 88, name: "מיתר מי", says: "מבריק ונוצץ. חותך דרך כל התזמורת." },
      { from: 89, to: 103, name: "הגובה", says: "דק ומתוח. בפיאניסימו שמימי, בפורטה צורם." },
    ],
    sound: { arco: "vns", pizz: "vnsP", trem: "vnsT", solo: "vn" }, power: 0, range: 24, arts: STRING_ARTS,
  },
  {
    id: "va", he: "ויולה", en: "Viola", short: "Va.", family: "strings", clefs: ["alto", "treble"], clefAt: [77],
    safe: [48, 84], edge: [48, 91], strings: [48, 55, 62, 69],
    registers: [
      { from: 48, to: 54, name: "מיתר דו", says: "עמוק, אפל ומעט נזלי. הצבע הכי מיוחד של הוויולה." },
      { from: 55, to: 61, name: "מיתר סול", says: "חם ורך. ממלא את האמצע בלי למשוך תשומת לב." },
      { from: 62, to: 68, name: "מיתר רה", says: "קול אלט שר ומלנכולי." },
      { from: 69, to: 91, name: "מיתר לה", says: "חודר ומעט מאנפף. בולט יותר מכינור באותו גובה." },
    ],
    sound: { arco: "vas", pizz: "vasP", trem: "vasT", solo: "va" }, power: -3, range: 22, arts: STRING_ARTS,
  },
  {
    id: "vc", he: "צ׳לו", en: "Cello", short: "Vc.", family: "strings", clefs: ["bass", "tenor", "treble"], clefAt: [62, 74],
    safe: [36, 81], edge: [36, 88], strings: [36, 43, 50, 57],
    registers: [
      { from: 36, to: 42, name: "מיתר דו", says: "יסוד עמוק ומלא. בס עם הרבה גוף." },
      { from: 43, to: 49, name: "מיתר סול", says: "עשיר ורך, נשמע היטב גם כבס וגם כקול פנימי." },
      { from: 50, to: 56, name: "מיתר רה", says: "קול בריטון שר וחם." },
      { from: 57, to: 88, name: "מיתר לה", says: "קול טנור מלא תשוקה. כאן הצ׳לו שר את המנגינות הגדולות." },
    ],
    sound: { arco: "vcs", pizz: "vcsP", trem: "vcsT", solo: "vc" }, power: -1, range: 24, arts: STRING_ARTS,
  },
  {
    id: "cb", he: "קונטרבס", en: "Double bass", short: "Cb.", family: "strings", writes: [7, 12], inKey: "8vb", clefs: ["bass", "tenor", "treble"], clefAt: [62, 74],
    safe: [28, 55], edge: [24, 67], strings: [28, 33, 38, 43],
    registers: [
      { from: 24, to: 33, name: "המיתרים הנמוכים", says: "רעם עמוק. יותר מרגישים מאשר שומעים, ולכן הוא כמעט תמיד מוכפל באוקטבה." },
      { from: 34, to: 45, name: "האמצע", says: "הבס של התזמורת: מוצק, ברור ומלא." },
      { from: 46, to: 67, name: "הגובה", says: "מתוח ומעט רפה. סולו אפשרי, אבל נשמע מאמץ." },
    ],
    sound: { arco: "cbs", pizz: "cbsP", trem: "cbsT", solo: "cb" }, power: -2, range: 22, arts: STRING_ARTS,
  },
  // ——— plucked ———
  {
    id: "hp", he: "נבל", en: "Harp", short: "Hp.", family: "plucked", clefs: ["treble", "bass"], grand: true,
    safe: [24, 103], edge: [23, 104],
    registers: [
      { from: 23, to: 40, name: "הבסים", says: "עמום ומהדהד, כמעט כמו גונג רך." },
      { from: 41, to: 76, name: "האמצע", says: "עגול, מלא וחם. כאן הנבל הכי עשיר." },
      { from: 77, to: 91, name: "הגובה", says: "בהיר וקצר, כמו טיפות." },
      { from: 92, to: 104, name: "הקצה", says: "יבש ודקיק, נבלע בקלות." },
    ],
    sound: { arco: "hp" }, power: -10, range: 18, arts: ["harm"],
  },
  {
    id: "gtr", he: "גיטרה", en: "Guitar", short: "Gtr.", family: "plucked", writes: [7, 12], inKey: "8vb", clefs: ["treble"],
    safe: [40, 83], edge: [40, 88], strings: [40, 45, 50, 55, 59, 64],
    registers: [
      { from: 40, to: 52, name: "הבסים", says: "רך ועמוק." },
      { from: 53, to: 71, name: "האמצע", says: "חם וקרוב, אינטימי." },
      { from: 72, to: 88, name: "הגובה", says: "בהיר ודק." },
    ],
    sound: { arco: "gtr" }, power: -16, range: 14,
  },
  {
    id: "mand", he: "מנדולינה", en: "Mandolin", short: "Mand.", family: "plucked", clefs: ["treble"],
    safe: [55, 88], edge: [55, 93], strings: [55, 62, 69, 76],
    registers: [{ from: 55, to: 93, name: "כל המנעד", says: "נקישה מתכתית קצרה. צליל ארוך נעשה בטרמולו." }],
    sound: { arco: "mand" }, power: -14, range: 14,
  },
  // ——— woodwinds ———
  {
    id: "picc", he: "פיקולו", en: "Piccolo", short: "Picc.", family: "winds", writes: [-7, -12], inKey: "8va", clefs: ["treble"],
    safe: [74, 103], edge: [74, 108],
    registers: [
      { from: 74, to: 84, name: "הנמוך", says: "חלש, אוורירי ומעט חלול. נבלע מתחת לכל דבר." },
      { from: 85, to: 98, name: "האמצע", says: "צלול ומתוק, נשמע כמו ציפור." },
      { from: 99, to: 108, name: "הגבוה", says: "שורק וחותך. עובר מעל תזמורת שלמה בפורטיסימו." },
    ],
    sound: { arco: "picc" }, power: -4, range: 20, arts: ["flz"],
  },
  {
    id: "fl", he: "חליל", en: "Flute", short: "Fl.", family: "winds", clefs: ["treble"],
    safe: [60, 96], edge: [59, 98],
    registers: [
      { from: 59, to: 66, name: "הנמוך", says: "נושם, קטיפתי ומעט אפל. יפה מאוד, אבל חלש: כל ליווי מכסה אותו." },
      { from: 67, to: 83, name: "האמצע", says: "רך, נקי וגמיש. נוח לכל דבר, אבל לא חזק." },
      { from: 84, to: 98, name: "הגבוה", says: "מבריק וחזק. כאן החליל עובר מעל התזמורת." },
    ],
    sound: { arco: "fl" }, power: -7, range: 16, arts: ["flz"],
  },
  {
    id: "afl", he: "חליל אלט", en: "Alto flute", short: "A. Fl.", family: "winds", writes: [3, 5], inKey: "G", clefs: ["treble"],
    safe: [55, 86], edge: [55, 91],
    registers: [
      { from: 55, to: 67, name: "הנמוך", says: "עמוק, כהה ועטוף. הצבע שבשבילו כותבים לו." },
      { from: 68, to: 91, name: "האמצע והגבוה", says: "דומה לחליל, חלש ממנו." },
    ],
    sound: { arco: "fl" }, power: -11, range: 14,
  },
  {
    id: "ob", he: "אבוב", en: "Oboe", short: "Ob.", family: "winds", clefs: ["treble"],
    safe: [58, 88], edge: [58, 93],
    registers: [
      { from: 58, to: 64, name: "הנמוך", says: "עבה, מאנפף וקשה לנגן בשקט." },
      { from: 65, to: 84, name: "האמצע", says: "הלב של האבוב: מתוק, מרוכז ומלא הבעה. נשמע תמיד." },
      { from: 85, to: 93, name: "הגבוה", says: "דק ומעט צווחני." },
    ],
    sound: { arco: "ob" }, power: -3, range: 14,
  },
  {
    id: "eh", he: "קרן אנגלית", en: "English horn", short: "E.H.", family: "winds", writes: [4, 7], inKey: "F", clefs: ["treble"],
    safe: [52, 79], edge: [52, 84],
    registers: [
      { from: 52, to: 59, name: "הנמוך", says: "עשיר ועצוב, מלא." },
      { from: 60, to: 76, name: "האמצע", says: "מלנכולי, רך וחם יותר מהאבוב. כלי של סולו." },
      { from: 77, to: 84, name: "הגבוה", says: "חלש, ובשביל הצליל הזה עדיף אבוב." },
    ],
    sound: { arco: "eh" }, power: -5, range: 14,
  },
  {
    id: "cl", he: "קלרינט", en: "Clarinet", short: "Cl.", family: "winds", writes: [1, 2], inKey: "B♭", clefs: ["treble"],
    safe: [50, 89], edge: [50, 94],
    registers: [
      { from: 50, to: 65, name: "שלומו", says: "כהה, עשיר ועמוק. נשמע אפילו בפיאניסימו." },
      { from: 66, to: 69, name: "צלילי הגרון", says: "חיוור ומעט חלש. כדאי לא להשאיר כאן מנגינה חשובה." },
      { from: 70, to: 84, name: "קלרינו", says: "בהיר, שר וגמיש. האזור הכי נוח." },
      { from: 85, to: 94, name: "הגבוה ביותר", says: "חודר וצווחני, וקשה בשקט." },
    ],
    sound: { arco: "cl" }, power: -5, range: 24,
  },
  {
    id: "ebcl", he: "קלרינט ב־E♭", en: "E♭ clarinet", short: "E♭ Cl.", family: "winds", writes: [-2, -3], inKey: "E♭", clefs: ["treble"],
    safe: [55, 91], edge: [55, 98],
    registers: [{ from: 55, to: 98, name: "כל המנעד", says: "חריף וחצוף. בגובה הוא נשמע כמעט כמו קריקטורה, ובשביל זה כותבים לו." }],
    sound: { arco: "cl" }, power: -3, range: 18,
  },
  {
    id: "bcl", he: "בס קלרינט", en: "Bass clarinet", short: "B. Cl.", family: "winds", writes: [8, 14], inKey: "B♭", clefs: ["treble"],
    safe: [34, 70], edge: [34, 77],
    registers: [
      { from: 34, to: 52, name: "הנמוך", says: "עמוק, קטיפתי ומעט מאיים. בס רך ושקט." },
      { from: 53, to: 77, name: "האמצע", says: "חם, יכול לשיר מנגינה." },
    ],
    sound: { arco: "bcl" }, power: -7, range: 20,
  },
  {
    id: "asax", he: "סקסופון אלט", en: "Alto saxophone", short: "A. Sax.", family: "winds", writes: [5, 9], inKey: "E♭", clefs: ["treble"],
    safe: [49, 77], edge: [49, 80],
    registers: [{ from: 49, to: 80, name: "כל המנעד", says: "חם, קולי וגמיש. חזק יותר מכלי העץ האחרים." }],
    sound: { arco: "sax" }, power: -1, range: 22,
  },
  {
    id: "tsax", he: "סקסופון טנור", en: "Tenor saxophone", short: "T. Sax.", family: "winds", writes: [8, 14], inKey: "B♭", clefs: ["treble"],
    safe: [44, 72], edge: [44, 75],
    registers: [{ from: 44, to: 75, name: "כל המנעד", says: "עבה ועשיר, קרוב לקול של זמר." }],
    sound: { arco: "tsax" }, power: 0, range: 22,
  },
  {
    id: "bn", he: "בסון", en: "Bassoon", short: "Bn.", family: "winds", clefs: ["bass", "tenor"], clefAt: [62],
    safe: [34, 72], edge: [34, 77],
    registers: [
      { from: 34, to: 45, name: "הנמוך", says: "עמוק, קנים ומעט גס. בס טוב לכלי העץ." },
      { from: 46, to: 64, name: "האמצע", says: "רך, עדין ומעט עצוב. קול טנור שר." },
      { from: 65, to: 77, name: "הגבוה", says: "מתוח ומלא הבעה, כמו קול שמנסה להגיע." },
    ],
    sound: { arco: "bn" }, power: -6, range: 16,
  },
  {
    id: "cbn", he: "קונטרבסון", en: "Contrabassoon", short: "Cbn.", family: "winds", writes: [7, 12], inKey: "8vb", clefs: ["bass"],
    safe: [22, 50], edge: [22, 53],
    registers: [{ from: 22, to: 53, name: "כל המנעד", says: "העומק הכי נמוך בתזמורת. מחזק בס, לא שר." }],
    sound: { arco: "cbn" }, power: -6, range: 14,
  },
  // ——— brass ———
  {
    id: "hn", he: "קרן", en: "Horn", short: "Hn.", family: "brass", writes: [4, 7], inKey: "F", clefs: ["treble", "bass"],
    safe: [41, 74], edge: [34, 77],
    registers: [
      { from: 34, to: 47, name: "הנמוך", says: "כהה וקשה לשליטה. צריך הרבה אוויר." },
      { from: 48, to: 71, name: "האמצע", says: "עגול, אצילי וחם. מגשר בין כלי העץ לכלי המתכת." },
      { from: 72, to: 77, name: "הגבוה", says: "גבורי, זוהר ומסוכן. כל צליל כאן הוא הישג." },
    ],
    sound: { arco: "hn" }, power: 1, range: 30, arts: ["stopped", "mute", "open", "flz"],
  },
  {
    id: "tpt", he: "חצוצרה", en: "Trumpet", short: "Tpt.", family: "brass", writes: [1, 2], inKey: "B♭", clefs: ["treble"],
    safe: [54, 82], edge: [52, 86],
    registers: [
      { from: 52, to: 59, name: "הנמוך", says: "כהה ומעט חלש, קשה לשמוע מתחת לתזמורת." },
      { from: 60, to: 76, name: "האמצע", says: "מבריק, ברור וחזק." },
      { from: 77, to: 86, name: "הגבוה", says: "זוהר ומתוח. בפורטה הוא שולט בתזמורת." },
    ],
    sound: { arco: "tpt", mute: "tptM" }, power: 4, range: 30, arts: ["mute", "open", "flz"],
  },
  {
    id: "tbn", he: "טרומבון", en: "Trombone", short: "Tbn.", family: "brass", clefs: ["bass", "tenor"], clefAt: [62],
    safe: [40, 70], edge: [34, 77],
    registers: [
      { from: 34, to: 39, name: "צלילי פדל", says: "עמוקים ורועדים. אפשריים, אבל לא נוחים." },
      { from: 40, to: 52, name: "הנמוך", says: "כבד ומאיים." },
      { from: 53, to: 67, name: "האמצע", says: "מלא, אצילי וחגיגי." },
      { from: 68, to: 77, name: "הגבוה", says: "מתוח וזוהר, כמעט כמו קרן." },
    ],
    sound: { arco: "tbn" }, power: 4, range: 30, arts: ["mute", "open"],
  },
  {
    id: "btbn", he: "טרומבון בס", en: "Bass trombone", short: "B. Tbn.", family: "brass", clefs: ["bass"],
    safe: [34, 65], edge: [28, 70],
    registers: [{ from: 28, to: 70, name: "כל המנעד", says: "רחב ועמוק, עם גוף של טובה ועוקץ של טרומבון." }],
    sound: { arco: "tbn" }, power: 5, range: 30, arts: ["mute", "open"],
  },
  {
    id: "tba", he: "טובה", en: "Tuba", short: "Tba.", family: "brass", clefs: ["bass"],
    safe: [28, 62], edge: [24, 65],
    registers: [
      { from: 24, to: 35, name: "הנמוך", says: "יסוד עמוק לכל כלי המתכת." },
      { from: 36, to: 55, name: "האמצע", says: "רך ועגול, מפתיע במתיקות שלו." },
      { from: 56, to: 65, name: "הגבוה", says: "מאומץ, ובכל זאת יכול לשיר." },
    ],
    sound: { arco: "tba" }, power: 3, range: 28, arts: ["mute"],
  },
  // ——— percussion with pitch ———
  {
    id: "timp", he: "טימפני", en: "Timpani", short: "Timp.", family: "perc", clefs: ["bass"],
    safe: [38, 57], edge: [36, 60],
    registers: [
      { from: 36, to: 45, name: "התופים הגדולים", says: "רעם עמוק ומתמשך." },
      { from: 46, to: 60, name: "התופים הקטנים", says: "מוגדר, צלול וקצר יותר." },
    ],
    sound: { arco: "timp" }, power: 4, range: 30,
  },
  {
    id: "xyl", he: "קסילופון", en: "Xylophone", short: "Xyl.", family: "perc", writes: [-7, -12], inKey: "8va", clefs: ["treble"],
    safe: [65, 108], edge: [65, 108],
    registers: [{ from: 65, to: 108, name: "כל המנעד", says: "יבש, קצר וחד. נשמע מעל הכול." }],
    sound: { arco: "xyl" }, power: -2, range: 18,
  },
  {
    id: "mar", he: "מרימבה", en: "Marimba", short: "Mar.", family: "perc", clefs: ["treble", "bass"], grand: true,
    safe: [45, 96], edge: [36, 96],
    registers: [
      { from: 36, to: 59, name: "הנמוך", says: "עמוק, רך ומהדהד בזכות הצינורות." },
      { from: 60, to: 96, name: "הגבוה", says: "עגול וקצר." },
    ],
    sound: { arco: "mar" }, power: -10, range: 16,
  },
  {
    id: "vib", he: "ויברפון", en: "Vibraphone", short: "Vib.", family: "perc", clefs: ["treble"],
    safe: [53, 89], edge: [53, 89],
    registers: [{ from: 53, to: 89, name: "כל המנעד", says: "מתכתי, רך ומהדהד. דוושה מחזיקה את הצלילים." }],
    sound: { arco: "vib" }, power: -9, range: 16,
  },
  {
    id: "glk", he: "גלוקנשפיל", en: "Glockenspiel", short: "Glk.", family: "perc", writes: [-14, -24], inKey: "15ma", clefs: ["treble"],
    safe: [79, 108], edge: [79, 108],
    registers: [{ from: 79, to: 108, name: "כל המנעד", says: "פעמונים זעירים ומבריקים. מוסיף נצנוץ לכל מנגינה." }],
    sound: { arco: "glk" }, power: -4, range: 16,
  },
  {
    id: "chm", he: "פעמונים", en: "Chimes", short: "Chm.", family: "perc", clefs: ["treble"],
    safe: [60, 77], edge: [60, 77],
    registers: [{ from: 60, to: 77, name: "כל המנעד", says: "פעמון כנסייה. הצליל שנשמע הוא לא תמיד הצליל שכתוב." }],
    sound: { arco: "chm" }, power: 0, range: 20,
  },
  // ——— percussion without pitch: written on one line, any pitch stands for the stroke ———
  ...([
    ["snare", "תוף סנר", "Snare drum", "S.D."], ["bd", "תוף גדול", "Bass drum", "B.D."], ["cym", "מצלתיים", "Cymbals", "Cym."],
    ["sus", "מצלה תלויה", "Suspended cymbal", "Sus. Cym."], ["gong", "טאם־טאם", "Tam-tam", "T.-t."], ["tri", "משולש", "Triangle", "Tri."],
    ["tamb", "טמבורין", "Tambourine", "Tamb."], ["wood", "קופסת עץ", "Wood block", "W.B."], ["temple", "בלוקי מקדש", "Temple blocks", "T.B."],
    ["cast", "קסטנייטות", "Castanets", "Cast."], ["claves", "קלאבס", "Claves", "Clv."], ["tom", "טום־טום", "Tom-tom", "T.T."],
    ["cowbell", "פעמון פרה", "Cowbell", "Cowb."], ["maracas", "מראקס", "Maracas", "Mrcs."], ["guiro", "גווירו", "Güiro", "Gui."], ["whip", "שוט", "Whip", "Whip"],
  ] as const).map(([id, he, en, short]): Instrument => ({
    id, he, en, short, family: "perc", clefs: ["percussion"], safe: [0, 127], edge: [0, 127], registers: [],
    sound: { arco: "drums" }, drum: id, power: id === "tri" || id === "claves" || id === "cast" ? -6 : id === "bd" || id === "cym" || id === "gong" ? 6 : 0, range: 30,
  })),
  // ——— keyboards ———
  {
    id: "cel", he: "צ׳לסטה", en: "Celesta", short: "Cel.", family: "keys", writes: [-7, -12], inKey: "8va", clefs: ["treble", "bass"], grand: true,
    safe: [60, 108], edge: [60, 108],
    registers: [{ from: 60, to: 108, name: "כל המנעד", says: "פעמונים רכים בתוך תיבה. עדין, וקל לכסות אותו." }],
    sound: { arco: "cel" }, power: -12, range: 12,
  },
  {
    id: "pno", he: "פסנתר", en: "Piano", short: "Pno.", family: "keys", clefs: ["treble", "bass"], grand: true,
    safe: [21, 108], edge: [21, 108],
    registers: [
      { from: 21, to: 47, name: "הבסים", says: "עמוק ומהדהד." },
      { from: 48, to: 83, name: "האמצע", says: "שר ועשיר." },
      { from: 84, to: 108, name: "הגובה", says: "בהיר וקצר." },
    ],
    sound: { arco: "piano" }, power: -4, range: 26,
  },
  {
    id: "hpsd", he: "צ׳מבלו", en: "Harpsichord", short: "Hpsd.", family: "keys", clefs: ["treble", "bass"], grand: true,
    safe: [29, 89], edge: [29, 89],
    registers: [{ from: 29, to: 89, name: "כל המנעד", says: "פריטה כסופה. אין לו פיאנו ופורטה, רק יותר או פחות מיתרים." }],
    sound: { arco: "hpsd" }, power: -12, range: 6,
  },
  {
    id: "org", he: "עוגב", en: "Organ", short: "Org.", family: "keys", clefs: ["treble", "bass"], grand: true,
    safe: [24, 96], edge: [24, 96],
    registers: [{ from: 24, to: 96, name: "כל המנעד", says: "צליל שלא נגמר. יכול להחזיק אקורד כל עוד הקליד לחוץ." }],
    sound: { arco: "org" }, power: 2, range: 20,
  },
  // ——— voices ———
  {
    id: "choir", he: "מקהלה", en: "Choir", short: "Ch.", family: "voice", clefs: ["treble", "bass"], grand: true,
    safe: [43, 79], edge: [40, 84],
    registers: [{ from: 40, to: 84, name: "כל המנעד", says: "ארבעה קולות: סופרן, אלט, טנור ובס." }],
    sound: { arco: "choir" }, power: -4, range: 22,
  },
];

const BY_ID = new Map(INSTRUMENTS.map((i) => [i.id, i]));
export function inst(id: string): Instrument {
  const i = BY_ID.get(id);
  if (!i) throw new Error(`no such instrument: "${id}"`);
  return i;
}

export const FAMILY_HE: Record<Family, string> = {
  strings: "כלי קשת", plucked: "כלי פריטה", winds: "כלי נשיפה מעץ", brass: "כלי נשיפה ממתכת",
  perc: "כלי הקשה", keys: "כלי מקלדת", voice: "קולות",
};

/** The order of a score, from the top: woodwinds, brass, percussion, plucked and keys, voices, strings. */
export const SCORE_ORDER = ["picc", "fl", "afl", "ob", "eh", "ebcl", "cl", "bcl", "asax", "tsax", "bn", "cbn", "hn", "tpt", "tbn", "btbn", "tba", "timp", "xyl", "glk", "mar", "vib", "chm", "hp", "gtr", "mand", "cel", "pno", "hpsd", "org", "choir", "vn", "va", "vc", "cb"];

/** "in range", "only for a fine player", or "out". */
export type Reach = "safe" | "edge" | "out";
export function reach(i: Instrument, midi: number): Reach {
  if (midi >= i.safe[0] && midi <= i.safe[1]) return "safe";
  if (midi >= i.edge[0] && midi <= i.edge[1]) return "edge";
  return "out";
}

export function registerOf(i: Instrument, midi: number): Register | undefined {
  return i.registers.find((r) => midi >= r.from && midi <= r.to);
}

/** The name of a written part: "קלרינט ב־B♭". */
export const partName = (i: Instrument) => (i.inKey && !/8v|15m/.test(i.inKey) ? `${i.he} ב־${i.inKey}` : i.he);
