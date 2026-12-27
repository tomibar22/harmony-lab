import { ReactNode } from "react";
import { EN } from "../lang";

/** The drawn signs of the app: one line weight, the colour of the text beside them. */
const Icon = ({ children, fill }: { children: ReactNode; fill?: boolean }) => (
  <svg className="icon" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden focusable="false" fill={fill ? "currentColor" : "none"} stroke={fill ? "none" : "currentColor"} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

export const SunIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="4" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <line key={a} x1="12" y1="2.6" x2="12" y2="4.8" transform={`rotate(${a} 12 12)`} />)}
  </Icon>
);
export const MoonIcon = () => <Icon><path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z" /></Icon>;
export const PlayIcon = () => <Icon fill><path d="M7.5 4.9v14.2c0 .8.9 1.3 1.6.9l11.2-7.1c.6-.4.6-1.4 0-1.8L9.1 4c-.7-.4-1.6.1-1.6.9Z" /></Icon>;
export const LoopIcon = () => <Icon><path d="M17 3.6 20 6.6l-3 3M20 6.6H8.2A4.2 4.2 0 0 0 4 10.8v1.4M7 20.4l-3-3 3-3M4 17.4h11.8a4.2 4.2 0 0 0 4.2-4.2v-1.4" /></Icon>;
export const StopIcon = () => <Icon fill><rect x="6" y="6" width="12" height="12" rx="1.6" /></Icon>;
export const SearchIcon = () => <Icon><circle cx="10.8" cy="10.8" r="6.3" /><line x1="15.6" y1="15.6" x2="20.5" y2="20.5" /></Icon>;
const LeftIcon = () => <Icon><path d="M20 12H4.6M10.6 5.8 4.4 12l6.2 6.2" /></Icon>;
const RightIcon = () => <Icon><path d="M4 12h15.4M13.4 5.8l6.2 6.2-6.2 6.2" /></Icon>;
/** onward, which in Hebrew is to the left */
export const OnIcon = EN ? RightIcon : LeftIcon;
export const BackIcon = EN ? LeftIcon : RightIcon;
export const CheckIcon = () => <Icon><path d="m5 12.6 4.6 4.6L19.4 7" /></Icon>;
export const CloseIcon = () => <Icon><path d="M6 6l12 12M18 6 6 18" /></Icon>;
export const LinkIcon = () => <Icon><path d="M10 14a4 4 0 0 0 5.7 0l3.2-3.2a4 4 0 0 0-5.7-5.7l-1.4 1.4M14 10a4 4 0 0 0-5.7 0l-3.2 3.2a4 4 0 0 0 5.7 5.7l1.4-1.4" /></Icon>;
export const PrintIcon = () => <Icon><path d="M7 8V3.8h10V8M7 17H4.6A1.6 1.6 0 0 1 3 15.4V9.6A1.6 1.6 0 0 1 4.6 8h14.8A1.6 1.6 0 0 1 21 9.6v5.8a1.6 1.6 0 0 1-1.6 1.6H17M7 13.8h10v6.4H7z" /></Icon>;
export const PhonesIcon = () => <Icon><path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14.5A1.5 1.5 0 0 1 5.5 13H7v6.5H5.5A1.5 1.5 0 0 1 4 18zM20 14.5a1.5 1.5 0 0 0-1.5-1.5H17v6.5h1.5A1.5 1.5 0 0 0 20 18z" /></Icon>;
