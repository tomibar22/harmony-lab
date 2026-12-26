/** A note value, drawn: the musical characters of fonts cannot be relied on. */
export function NoteIcon({ dur }: { dur: number }) {
  const dotted = dur === 1.5 || dur === 3;
  const hollow = dur >= 2;
  return (
    <svg className="hz-noteicon" viewBox="0 0 22 26" width="20" height="24" aria-hidden>
      <ellipse cx="8.5" cy="20" rx="4.6" ry="3.3" transform="rotate(-20 8.5 20)" fill={hollow ? "none" : "currentColor"} stroke="currentColor" strokeWidth={hollow ? 1.8 : 0.6} />
      {dur < 4 && <path d="M12.7 18.8V3.5" stroke="currentColor" strokeWidth="1.5" />}
      {dur < 1 && <path d="M12.7 3.5c.6 4 6 4.6 4.2 10.3 0-3.4-2.4-4.6-4.2-5.2z" fill="currentColor" />}
      {dur < 0.5 && <path d="M12.7 8c.6 4 6 4.6 4.2 10.3 0-3.4-2.4-4.6-4.2-5.2z" fill="currentColor" />}
      {dotted && <circle cx="17.5" cy="19.2" r="1.7" fill="currentColor" />}
    </svg>
  );
}
