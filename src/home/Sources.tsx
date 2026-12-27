import type { Book } from "../books";
import { anyProgress } from "../progress";

/** Where the lessons, the music and the sound come from. */
export const Sources = ({ book }: { book?: Book }) => (
  <footer className="sources">
    {!book && (
      <p className="sources-move">
        <a href="#/offline">לשמור לשימוש בלי אינטרנט</a>
        {anyProgress() && <a href="#/move">להעביר את ההתקדמות למכשיר אחר</a>}
      </p>
    )}
    {book ? (
      <p>
        עיבוד פדגוגי מקורי בעברית של מושגי היסוד {book.subject}, בהשראת סדר ההוראה בספר <span dir="ltr">{book.source}</span>
        {book.edition}. לשון הספר אינה מתורגמת ואינה משוכפלת.
      </p>
    ) : (
      <p>השיעורים נכתבו מחדש בעברית, בהשראת סדר ההוראה של ספרי יסוד. שם הספר מופיע בתחתית של כל אחד מהם.</p>
    )}
    <p>
      הדוגמאות הן יצירות בנחלת הכלל, ששורטטו ונוגנו מחדש, או קטעים מקוריים. צליל הפסנתר הוא עיבוד של{" "}
      <span dir="ltr"><a href="https://freepats.zenvoid.org/Piano/acoustic-grand-piano.html">Salamander Grand Piano</a>, Alexander Holm, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a></span>. הבס והתופים:{" "}
      <span dir="ltr">Fluid R3, Frank Wen, MIT</span>.
    </p>
  </footer>
);
