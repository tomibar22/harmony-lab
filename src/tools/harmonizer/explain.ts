/** Saying in words what a setting does: a name and a sentence for the whole,
 *  and for every chord its job, its road on, and where to read more. */

import { chroma, leaving, mod12, sameChord } from "../../engine/chords";
import { intervalBetween, midiOf, nameHeOf } from "../../workbook/pitch";
import { moveShare } from "./bach";
import { Cadence, IdeaId, Opt, Setting, leapsByThird } from "./engine";

const steps = (s: Setting) => {
  let step = 0;
  let moves = 0;
  let contrary = 0;
  let chromatic = 0;
  for (let i = 1; i < s.chords.length; i++) {
    const [a, b] = [s.chords[i - 1], s.chords[i]];
    const d = midiOf(b.b) - midiOf(a.b);
    const e = midiOf(b.s) - midiOf(a.s);
    if (d !== 0) moves += 1;
    if (d !== 0 && Math.abs(d) <= 2) step += 1;
    if (Math.abs(d) === 1 && a.b.letter === b.b.letter) chromatic += 1;
    if (d * e < 0) contrary += 1;
  }
  return { step, moves, contrary, chromatic };
};

export const TITLES: Record<IdeaId, string> = {
  steady: "יציב ופשוט",
  singing: "בס שר",
  chorale: "ברוח הכורל",
  mirror: "תנועה נגדית",
  fifths: "לפי הקווינטות",
  journey: "יוצאים מהבית",
  deceptive: "קדנצה נמנעת",
  chromatic: "גוונים כרומטיים",
  colour: "צבע כהה",
  thirds: "קפיצת טרצה",
};

export const CADENCE_HE: Record<Cadence["kind"], string> = {
  perfect: "אותנטית שלמה",
  imperfect: "אותנטית לא שלמה",
  soft: "אותנטית רכה",
  half: "חצי קדנצה",
  plagal: "פלגלית",
  deceptive: "נמנעת",
  none: "ללא קדנצה",
};

const colourful = (o: Opt) => (o.family === "mixture" && !o.picardy) || o.family === "chromatic" || o.family === "mediant";
const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} ו־${xs[xs.length - 1]}`);
const nth = (i: number) => `צליל ${i + 1}`;
const uniq = (xs: string[]) => [...new Set(xs)];

/** One sentence that says what sets this proposal apart. */
export function sentence(idea: IdeaId, s: Setting): string {
  const f = steps(s);
  const named = (test: (o: Opt) => boolean, most = 3) => uniq(s.opts.filter(test).map((o) => o.id)).slice(0, most);
  const applied = named((o) => o.family === "applied");
  const colours = named(colourful);
  switch (idea) {
    case "steady": {
      const roots = s.opts.filter((o) => o.spec.bassIdx === 0).length;
      return `רוב האקורדים במצב יסודי (${roots} מתוך ${s.opts.length}). בסיס טוב להתחיל ממנו.`;
    }
    case "singing":
      return `הבס הולך בצעדים ב־${f.step} מתוך ${f.moves} התנועות שלו, ונשמע כמו מנגינה שנייה.`;
    case "chorale":
      return "כל מעבר כאן נבחר לפי מה ששכיח בכורלים של באך.";
    case "mirror":
      return `הסופרן והבס נעים בכיוונים הפוכים ב־${f.contrary} מתוך ${s.chords.length - 1} המעברים.`;
    case "fifths": {
      const n = s.opts.filter((o, i) => i > 0 && mod12(o.spec.rootPc - s.leaves[i - 1].spec.rootPc) === 5).length;
      return `היסודות יורדים בקווינטה ב־${n} מתוך ${s.opts.length - 1} המעברים: התנועה החזקה והברורה ביותר.`;
    }
    case "journey": {
      const away = uniq(s.opts.filter((o) => o.key !== s.opts[s.opts.length - 1].key || o.key !== 0).map((o) => String(o.key)));
      const names = uniq(s.keys.map((k) => k.key.nameHe)).slice(1, 3);
      return away.length && names.length ? `הדרך עוברת דרך ${list(names)} וחוזרת הביתה.` : "הדרך עוברת בסולם קרוב וחוזרת הביתה.";
    }
    case "deceptive": {
      const at = s.opts.findIndex((o, i) => i > 0 && o.spec.degree === 6 && s.leaves[i - 1].spec.degree === 5 && s.leaves[i - 1].spec.secondaryOf == null && o.spec.secondaryOf == null);
      return `ב${nth(Math.max(at, 0))} הדומיננטה לא מגיעה הביתה: היא נפתרת אל ${at >= 0 ? s.opts[at].id : "vi"}.`;
    }
    case "chromatic":
      return `${list([...applied, ...colours].slice(0, 3))} ${applied.length + colours.length > 1 ? "מושכים" : "מושך"} את הקו אל צלילים שמחוץ לסולם.`;
    case "colour":
      return `${list(colours)} ${colours.length > 1 ? "מכהים" : "מכהה"} את הצבע לרגע.`;
    case "thirds":
      return `${list(named(leapsByThird))}: יסודות שקופצים בטרצה במקום בקווינטה, וצבע שמתחלף בבת אחת.`;
  }
}

/** Title and sentence of every proposal; a second go at the same idea says what
 *  is new in it. */
export function captions(all: { idea: IdeaId; setting: Setting }[]): { title: string; text: string }[] {
  return all.map((p, i) => {
    const kin = all.slice(0, i).filter((q) => q.idea === p.idea);
    if (!kin.length) return { title: TITLES[p.idea], text: sentence(p.idea, p.setting) };
    const fresh = p.setting.opts.flatMap((o, k) => (kin.every((q) => q.setting.opts[k].sound !== o.sound) ? [k] : []));
    const some = uniq(fresh.map((k) => p.setting.opts[k].id)).slice(0, 3);
    return {
      title: `${TITLES[p.idea]}, דרך ${["שנייה", "שלישית", "רביעית", "חמישית"][kin.length - 1] ?? "נוספת"}`,
      text: fresh.length > 1 ? `${fresh.length} אקורדים אחרים, ביניהם ${list(some)}.` : sentence(p.idea, p.setting),
    };
  });
}

/* ================= one chord ================= */

const TARGET_HE = "הדומיננטה של";

export type ChordStory = { role: string; lines: string[]; unit: string };

export function unitOf(o: Opt): string {
  const { spec } = o;
  if (spec.secondaryOf != null) return "20";
  if (spec.kind === "cad64") return "11";
  if (spec.kind === "aug6") return "25";
  if (/^♭II/.test(o.id)) return "24";
  if (spec.kind === "ct" || o.family === "mediant") return "26";
  if (o.family === "mixture" && !o.picardy) return "22";
  if (spec.bassIdx === 2 && !spec.isSeventh) return "17";
  if (spec.degree === 5 && o.id.startsWith("V")) return spec.bassIdx === 0 ? "07" : spec.isSeventh ? "09" : "08";
  if (spec.degree === 1) return spec.isSeventh ? "23" : spec.bassIdx === 0 ? "07" : "08";
  if (spec.degree === 7 && spec.family.startsWith("D")) return spec.isSeventh ? "23" : "08";
  if (spec.degree === 2 || spec.degree === 4) return spec.isSeventh ? "13" : spec.degree === 4 && spec.bassIdx === 1 ? "12" : "10";
  if (spec.degree === 6) return spec.isSeventh ? "23" : "12";
  return "14";
}

function roleOf(o: Opt, next: Opt | null): string {
  const { spec } = o;
  if (spec.secondaryOf != null) return `דומיננטה משנית: ${TARGET_HE} ${o.id.split("/")[1]}`;
  if (spec.kind === "cad64") return "קוורט־סקסט קדנציאלי: עיכוב מעל הבס של V";
  if (spec.kind === "aug6") return "סקסטה מוגדלת: שני צלילים שנפתחים אל {5}";
  if (/^♭II/.test(o.id)) return "נפוליטני: הכנה כהה לדומיננטה";
  if (spec.kind === "ct") return "אקורד קישוטי שמקיף צליל משותף";
  if (o.passing) return "אקורד עובר בתוך הדומיננטה";
  if (o.family === "mediant") return "קפיצת צבע: יסוד במרחק טרצה";
  if (o.picardy) return "טרצת פיקרדי: סיום מז'ורי במינור";
  if (spec.kind === "triad" && spec.bassIdx === 2) return "‏6/4 עובר או שכן: תנועה, לא יציבות";
  const borrowed = o.family === "mixture" ? ", שאול מהפרלל" : "";
  if (spec.family.startsWith("D")) return `דומיננטה${borrowed}`;
  if (spec.degree === 1) return `טוניקה${borrowed}`;
  if (spec.degree === 2 || spec.degree === 4) return (next && next.spec.degree === 1 && next.spec.secondaryOf == null ? "סובדומיננטה" : "הכנה לדומיננטה") + borrowed;
  if (spec.degree === 6) return `תחליף לטוניקה${borrowed}`;
  if (spec.degree === 3) return "גשר בין הטוניקה לסובדומיננטה";
  return `אקורד מעבר${borrowed}`;
}

const PLACE = ["היסוד", "הטרצה", "הקווינטה", "הספטימה", "הנונה"];

export function storyOf(s: Setting, i: number): ChordStory {
  const o = s.opts[i];
  const next = s.opts[i + 1] ?? null;
  const out = s.leaves[i];
  const lines: string[] = [];
  const top = o.spec.tones.findIndex((t) => chroma(t) === chroma(s.chords[i].s));
  const plain = o.spec.kind !== "cad64" && o.spec.kind !== "aug6";
  if (top >= 0 && plain) lines.push(`הסופרן הוא ${PLACE[top]} של האקורד${top === 3 ? ", ולכן ירד בצעד" : ""}.`);

  if (out !== o && out.key !== o.key) {
    const to = s.keys.find((k, n) => n > 0 && k.key.mode === out.mode && chroma({ ...k.key.tonic, octave: 4 }) === tonicOf(out));
    lines.push(`אקורד ציר: ${o.id} הוא גם ${out.id}${to ? ` ב${to.key.nameHe}` : ""}.`);
  }
  const cadence = s.cadences.find((c) => c.at === i);
  if (cadence && cadence.kind !== "none") lines.push(cadence.kind === "half" ? "כאן נעצר המשפט בחצי קדנצה." : `כאן נסגרת קדנצה ${CADENCE_HE[cadence.kind]}.`);

  if (next && !cadence) {
    const [a, b] = [s.chords[i].b, s.chords[i + 1].b];
    const d = midiOf(b) - midiOf(a);
    const iv = intervalBetween(a, b);
    const spec = leaving(o.spec);
    if (sameChord(spec, next.spec)) lines.push("אותו אקורד נמשך, והקולות מחליפים מקומות.");
    else if (spec.ltPc != null && spec.resolvePc != null && next.spec.rootPc === spec.resolvePc) {
      const lt = o.spec.tones.find((t) => chroma(t) === spec.ltPc);
      if (lt) lines.push(`${nameHeOf(lt)} הוא צליל מוביל, והוא דוחף אל ${nameHeOf(next.spec.tones.find((t) => chroma(t) === spec.resolvePc) ?? next.spec.tones[0])}.`);
    } else if (Math.abs(d) === 1 && a.letter === b.letter) lines.push(`הבס מחליק בחצי טון כרומטי: ${nameHeOf(a)}–${nameHeOf(b)}.`);
    else if (d !== 0 && Math.abs(d) <= 2) lines.push(`הבס ${d > 0 ? "עולה" : "יורד"} בצעד אל ${nameHeOf(b)}.`);
    else if (d === 0) lines.push("הבס נשאר במקום, והקולות שמעליו זזים.");
    else if (iv) lines.push(`הבס קופץ אל ${nameHeOf(b)}.`);
    if (out.key === next.key && !sameChord(spec, next.spec)) {
      const share = moveShare(out.mode, out.id, next.id);
      if (share != null && share >= 0.2) lines.push(`מהלך שכיח אצל באך: בערך ${Math.round(share * 100)}% מההמשכים של ${out.id}.`);
      else if (share != null && share < 0.02) lines.push("מהלך נדיר אצל באך.");
    }
  }
  return { role: roleOf(o, next), lines, unit: unitOf(o) };
}

const tonicOf = (o: Opt): number | null => {
  // the tonic a chord is heard against, read off its own function
  const { spec } = o;
  if (spec.secondaryOf != null) return null;
  if (spec.resolvePc != null) return spec.resolvePc;
  const major = [0, 2, 4, 5, 7, 9, 11];
  const minor = [0, 2, 3, 5, 7, 8, 10];
  return mod12(spec.rootPc - (o.mode === "major" ? major : minor)[spec.degree - 1]);
};

/** A few words about what swapping a chord does to the sound. */
export function flavour(from: Opt, to: Opt): string {
  if (to.spec.secondaryOf != null) return `מושך אל ${to.id.split("/")[1]}`;
  if (to.spec.kind === "aug6" || /^♭II/.test(to.id)) return "כהה ומתוח";
  if (to.family === "mixture") return "צבע מהפרלל";
  if (to.family === "mediant") return "קפיצת צבע";
  if (to.spec.kind === "cad64") return "מעכב את V";
  if (to.spec.rootPc === from.spec.rootPc && chroma(to.spec.tones[1]) === chroma(from.spec.tones[1])) {
    if (to.spec.isSeventh !== from.spec.isSeventh) return to.spec.isSeventh ? "אותו אקורד, עם ספטימה" : "אותו אקורד, בלי ספטימה";
    return to.spec.bassIdx === 0 ? "אותו אקורד, יציב יותר" : to.spec.bassIdx === 2 && !to.spec.isSeventh ? "אותו אקורד, מרחף" : "אותו אקורד, קל יותר";
  }
  if (to.spec.family.startsWith("D")) return "דומיננטה: מתח";
  if (to.spec.degree === 1) return "טוניקה: מנוחה";
  if (to.spec.degree === 6) return "רך, במקום הטוניקה";
  if (to.spec.degree === 2 || to.spec.degree === 4) return "הכנה לדומיננטה";
  return "גוון אחר";
}
