import { useEffect, useState } from "react";
import { LinkIcon } from "../components/icons";
import { Pack, fromText, packUp, sizeOf, toText, unpack } from "../carry";

const many = (n: number, one: string, more: string) => (n === 1 ? one : `${n} ${more}`);
const said = (p: Pack) => {
  const s = sizeOf(p);
  const units = many(s.units, "יחידה אחת", "יחידות");
  return s.solved ? `${units} ו־${many(s.solved, "תרגיל פתור אחד", "תרגילים פתורים")}` : units;
};

/** Progress goes to another device as a link, and is added to what is already there. */
export function Move() {
  const given = new URLSearchParams(window.location.hash.split("?")[1]).get("d");
  return (
    <div className="page">
      <h1>{given ? "התקדמות ממכשיר אחר" : "למכשיר אחר"}</h1>
      {given ? <Take text={given} /> : <Give />}
    </div>
  );
}

function Give() {
  const [link, setLink] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [pack] = useState(packUp);
  useEffect(() => {
    void toText(pack).then((t) => setLink(`${window.location.origin}${window.location.pathname}#/move?d=${t}`));
  }, [pack]);
  if (!sizeOf(pack).units) return <p className="lede">עוד אין כאן התקדמות להעביר. היא נשמרת במכשיר הזה, מהיחידה הראשונה שתקראו.</p>;
  const canShare = typeof navigator.share === "function";
  return (
    <>
      <p className="lede">ההתקדמות נשמרת רק במכשיר הזה. הקישור מכיל את כולה: {said(pack)}. פתחו אותו במכשיר השני, והיא תתווסף למה שכבר יש שם.</p>
      <div className="wb-actions">
        <button className="play-btn" disabled={!link} onClick={() => void navigator.clipboard.writeText(link!).then(() => setDone(true))}><LinkIcon /> {done ? "הועתק" : "העתקת הקישור"}</button>
        {canShare && <button className="play-btn ghost" disabled={!link} onClick={() => void navigator.share({ url: link! }).catch(() => undefined)}>שליחה</button>}
      </div>
      <p className="page-note">מהלכים, מנגינות וקטעים שכתבתם בכלים לא עוברים בקישור הזה.</p>
    </>
  );
}

function Take({ text }: { text: string }) {
  const [pack, setPack] = useState<Pack | null | undefined>(undefined);
  const [added, setAdded] = useState(false);
  useEffect(() => void fromText(text).then(setPack), [text]);
  if (pack === undefined) return <p className="lede">קורא את הקישור…</p>;
  if (pack === null) return <p className="lede">הקישור לא שלם. נסו להעתיק אותו שוב מהמכשיר הראשון.</p>;
  if (added) return <><p className="lede">ההתקדמות נוספה.</p><div className="wb-actions"><a className="play-btn" href="#/">לדף הבית</a></div></>;
  return (
    <>
      <p className="lede">בקישור יש {said(pack)}. מה ששמור כאן לא יימחק.</p>
      <div className="wb-actions"><button className="play-btn" onClick={() => { unpack(pack); setAdded(true); }}>להוסיף להתקדמות שלי</button></div>
    </>
  );
}
