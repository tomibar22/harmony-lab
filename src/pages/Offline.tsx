import { useEffect, useState } from "react";
import { allKept, canKeep, keepAll, missing } from "../offline";

const apple = () => (/iPhone|iPad/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)) && !window.matchMedia("(display-mode: standalone)").matches;

/** Everything can be brought to the device at once, for a train or a practice room without a network. */
export function Offline() {
  const [all, setAll] = useState(allKept);
  const [size, setSize] = useState<number | null>(null);
  const [part, setPart] = useState<number | null>(null);
  const [cut, setCut] = useState(false);
  useEffect(() => { if (canKeep && !all) missing().then(setSize, () => undefined); }, [all]);
  const bring = () => {
    setCut(false);
    setPart(0);
    keepAll(setPart).then(() => setAll(true), () => setCut(true)).finally(() => setPart(null));
  };
  return (
    <div className="page">
      <h1>בלי אינטרנט</h1>
      {!canKeep ? (
        <p className="lede">הדפדפן הזה לא יודע לשמור את האתר לשימוש בלי רשת. נסו דפדפן אחר, או חלון שאינו פרטי.</p>
      ) : all ? (
        <p className="lede" role="status">הכול שמור במכשיר הזה: כל הספרים, הכלים והצלילים. אפשר לכבות את הרשת ולנגן.</p>
      ) : (
        <>
          <p className="lede">
            דפים שכבר פתחתם נשמרו במכשיר, ונפתחים גם בלי רשת. אפשר להביא מראש גם את כל השאר: ספרים, כלים וצלילים{size ? `, עוד ${(size / 1e6).toFixed(1)} מ״ב` : ""}.
          </p>
          {part === null ? (
            <div className="wb-actions"><button className="play-btn" onClick={bring}>{cut ? "להמשיך" : "לשמור הכול"}</button></div>
          ) : (
            <div className="keep"><progress max={1} value={part} aria-label="כמה כבר נשמר" /><span>{Math.floor(part * 100)}%</span></div>
          )}
          {cut && <p className="page-note" role="status">החיבור נקטע. מה שכבר ירד נשאר כאן.</p>}
        </>
      )}
      {canKeep && apple() && <p className="page-note">באייפון ובאייפד הוסיפו את האתר למסך הבית. בלי זה, המכשיר עלול למחוק את מה ששמור אחרי שבוע בלי ביקור.</p>}
    </div>
  );
}
