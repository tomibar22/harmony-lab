# מעבדת הרמוניה · Harmony Lab

עיבוד עברי אינטראקטיבי, יחידה אחר יחידה, של המהלך הפדגוגי בספר
*Harmony & Voice Leading* (אלדוול, שכטר וקדוולדר, מהדורה 5).

באפליקציה יש שמונה ספרים, כל אחד עם מפת לימוד משלו: הרמוניה (`src/units`), קונטרפונקט
(`src/counterpoint`, ‏[תוכנית](docs/counterpoint-plan.md)), הרמוניה של המאה העשרים
(`src/twentieth`, ‏[תוכנית](docs/twentieth-plan.md)), השפה של ברטוק
(`src/bartok`, ‏[תוכנית](docs/bartok-plan.md)), ג'אז (`src/jazz`, ‏[תוכנית](docs/jazz-plan.md)),
מקצב ומשקל (`src/rhythm`, ‏[תוכנית](docs/rhythm-plan.md))
שמיעה מבנית (`src/structure`, ‏[תוכנית](docs/structure-plan.md))
ותזמור (`src/orchestra`, ‏[תוכנית](docs/orchestration-plan.md), הצלילים ב־[`src/orchestra/sounds`](src/orchestra/sounds/README.md)).

לצד הספרים יש כלי עבודה (`src/tools`): סדנת ההרמוניזציה ([תיעוד](docs/harmonizer.md)),
סדנת הקונטרפונקט ([תיעוד](docs/counterpoint-tool.md)), סדנת המוטיב ([תיעוד](docs/motif.md)),
הרמוניה ליד הפסנתר ([תיעוד](docs/piano.md)), מפת האזורים ([תיעוד](docs/regions.md)),
לבד ליד הפסנתר ([תיעוד](docs/solo.md)), סדנת הקו ([תיעוד](docs/line.md)),
בס ותופים (`src/tools/band`, הצלילים ב־[`src/engine/band`](src/engine/band/README.md)),
סדנת התזמור (`src/tools/orchestrate`)
ומבחן שמיעה מכל הספרים (`src/ear`).

## מסביב לספרים

| כתובת | מה יש שם | קוד |
|---|---|---|
| `#/paths` | שלושה מסלולים דרך הספרים | `src/paths.ts` |
| `#/daily` | עשר דקות להיום: שמיעה, חזרה ולהקה | `src/daily.ts` |
| `#/review` | תרגילים שהגיע זמנם לחזור | `src/review.ts` |
| `#/words` | מילון וחיפוש, נאספים מהשיעורים עצמם בזמן הבנייה | `src/search.ts`, `vite.words.ts` |
| `#/move` | העברת ההתקדמות למכשיר אחר בקישור | `src/carry.ts` |
| `#/offline` | שמירת כל האתר לשימוש בלי רשת | `src/offline.ts`, `public/sw.js` |

בסוף כל יחידה מופיעים קישורים ליחידות קרובות והמלצות האזנה (`src/more.ts`).
אפשר להפנות לסעיף בשיעור עם `?s=<סעיף>`, ולתרגיל בחוברת עם `?x=<תרגיל>.<מספר>`.

## עברית ואנגלית

הכפתור `EN` / `עב` בסרגל העליון עובר לאותו מקום בשפה השנייה, והבחירה נשמרת. העברית בכתובת `/`, האנגלית ב־`/en/`.

- השיעורים נכתבים **פעם אחת, בעברית**. בזמן הבנייה `english.ts` מחליף כל משפט באנגלית שלו, מתוך `english/<התיקייה ב־src>.json`.
- אחרי שמוסיפים או משנים טקסט: `node scripts/english.ts missing` מראה מה עוד בלי אנגלית. `sheets` מכין דף לתרגום, `add` מחזיר אותו, ו־`say` נותן למילה תרגום אחר בתיקייה אחת.
- `english.test.ts` נכשל כשחסר תרגום, כשנשארה עברית, או כששתי תשובות שונות נראות אותו דבר באנגלית.
- `scripts/try-english.cjs` מצלם את הדפים באנגלית ומחפש בהם עברית.

## טעינה ורשת

- **הפסנתר** (`src/engine/piano.ts`): נגינה מחכה רק לקלידים שהיא צריכה. השאר מגיעים ברקע, ובדף הבית לא מגיעים עד שמנגנים או נכנסים לדף אחר.
- **בלי רשת** (`public/sw.js`): הדף עצמו תמיד נלקח מהרשת, וקבצים שהשם שלהם משתנה עם התוכן נלקחים מהמכשיר. אחרי גרסה חדשה הקבצים הישנים נמחקים, ומי ששמר הכול מקבל את החדשים.
- `vite.files.ts` כותב בכל בנייה את `files.json`, רשימת הקבצים והגודל שלהם.

## What the tool teaches
Classical tonal harmony from the ground up — keys, scales, scale degrees,
stable vs. active tones, key signatures, minor forms, modes — as an
interactive, audible, Hebrew-language experience.

## The copyright stance (important)
- The book's **text is never translated or reproduced**. Every explanation
  here is an original Hebrew adaptation of the underlying (uncopyrightable)
  concepts, following the book's pedagogical arc.
- The **musical examples are public domain** (Mozart, Handel, Brahms…) and are
  re-engraved with VexFlow and re-sequenced with Tone.js.

## Musical concept it reveals
That a key is a *system of directed relationships* around a tonic — not a
collection of notes. Every widget lets you *hear* the pull: active tones
resolving, half steps intensifying, minor forms trading smoothness for a
leading tone.

## Core interaction design
- Every notated example is playable, with synchronized note highlighting.
- Scale degrees are first-class UI objects (number + caret, name, tendency).
- Units end with self-checking drills (key signatures, relatives, degrees).
- Progress persists in localStorage; glossary terms cross-link between units.

## Tech approach
- Vite + React 19 + TypeScript
- VexFlow 5 for engraving, Tone.js for audio
- Vitest: every example and exercise is checked for what it claims (`npx vitest run`)
- No backend; deployed on Vercel

## Working process (one unit at a time)
1. Read the unit in the book → extract the concept sequence.
2. Write an original Hebrew lesson (`src/units/unitNN/`).
3. Reuse/extend shared components (`src/components/`).
4. Verify in browser (audio, engraving, RTL, both themes), then commit+push.

## Run
```bash
pnpm install
pnpm dev   # port 5176
```
