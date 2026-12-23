"use client";
// The logo in the menu. It keeps opening to write "huy dinh" and closing again.
// Pointing at it or tabbing to it keeps the name open. With reduced motion the name is simply shown.
import { useEffect, useRef, useState, type CSSProperties } from "react";

// Milliseconds, including the time the letters take to appear or disappear
const FIRST_WAIT = 700;
const OPEN_FOR = 4600;
const CLOSED_FOR = 2800;

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// One pen stroke. show / hide: when it is written and erased, in seconds after opening / closing
function Pen({ d, show, hide, time = 0.35 }: { d: string; show: number; hide: number; time?: number }) {
  return <path d={d} pathLength={1} className="pen" style={{ "--show": `${show}s`, "--hide": `${hide}s`, "--time": `${time}s` } as CSSProperties} />;
}

export default function Wordmark() {
  const [open, setOpen] = useState(false);
  const timer = useRef(0); // 0 while the name is held open

  const loop = (next: boolean, wait: number) => {
    timer.current = window.setTimeout(() => {
      setOpen(next);
      loop(!next, next ? OPEN_FOR : CLOSED_FOR);
    }, wait);
  };
  const hold = () => { clearTimeout(timer.current); timer.current = 0; setOpen(true); };
  const release = () => {
    if (timer.current || reducedMotion()) return;
    setOpen(false);
    loop(true, CLOSED_FOR);
  };

  useEffect(() => {
    if (reducedMotion()) setOpen(true);
    else loop(true, FIRST_WAIT);
    return () => clearTimeout(timer.current);
  }, []);

  return (
    <a
      href="#top"
      aria-label="Huy Dinh, back to top"
      className="mr-auto flex min-h-11 items-center"
      onPointerEnter={e => { if (e.pointerType === "mouse") hold(); }}
      onPointerLeave={e => { if (e.pointerType === "mouse") release(); }}
      onFocus={e => { if (e.currentTarget.matches(":focus-visible")) hold(); }}
      onBlur={release}
    >
      <span className="wordmark" data-open={open} aria-hidden>
        {/* Drawn in the coordinates of public/logo.svg: line 66 wide, curves of radius 115, x-height 210, baseline 507 */}
        <svg viewBox="11 52 2333 456">
          <defs>
            <linearGradient id="wm-ink" gradientUnits="userSpaceOnUse" x1="0" y1="507" x2="0" y2="53">
              <stop offset="0" stopColor="var(--title-a)" />
              <stop offset="1" stopColor="var(--title-b)" />
            </linearGradient>
            {/* Keeps the gap between the h and the d while the logo is closed */}
            <mask id="wm-gap" maskUnits="userSpaceOnUse" x="0" y="0" width="2400" height="700">
              <rect width="2400" height="700" fill="#fff" />
              <circle cx="158.5" cy="358" r="170" fill="#000" />
            </mask>
            <clipPath id="wm-stem"><path d="M2047 52.5h7c34 0 60 27 60 62V507h-67z" /></clipPath>
          </defs>
          <g fill="none" stroke="url(#wm-ink)" strokeWidth="66">
            {/* h */}
            <path d="M11.5 52.5h7c34 0 60 27 60 62V507h-67z" fill="url(#wm-ink)" stroke="none" />
            <path d="M44.5 358A114 115 0 0 1 272.5 358" />
            <Pen d="M272.5 345V507" show={0.12} hide={1.05} time={0.3} />
            {/* u, y */}
            <Pen d="M398.5 210V358A115 115 0 0 0 628.5 358V210" show={0.55} hide={0.5} />
            <Pen d="M628.5 210V507" show={0.8} hide={0.45} time={0.2} />
            <Pen d="M754.5 210V358A115 115 0 0 0 984.5 358V210" show={0.85} hide={0.35} />
            <Pen d="M984.5 210V530A115 115 0 0 1 869.5 645H800" show={1.1} hide={0.25} time={0.3} />
            {/* d: slides right to make room */}
            <g mask="url(#wm-gap)"><path className="slide" d="M505 358A116.25 115 0 0 0 272.5 358" /></g>
            <g className="slide">
              <path d="M272.5 345V358A116.25 115 0 0 0 505 358" />
              <path d="M538.5 52.5h-7c-34 0-60 27-60 62V360h67z" fill="url(#wm-ink)" stroke="none" />
            </g>
            {/* i, n, h */}
            <Pen d="M1598.5 210V507" show={1.2} hide={0.3} time={0.2} />
            <Pen d="M1598.5 84V158" show={1.35} hide={0.25} time={0.12} />
            <Pen d="M1724.5 210V507" show={1.35} hide={0.25} time={0.2} />
            <Pen d="M1724.5 358A115 115 0 0 1 1954.5 358V507" show={1.45} hide={0.15} />
            <g clipPath="url(#wm-stem)"><Pen d="M2080.5 52V507" show={1.65} hide={0.1} time={0.25} /></g>
            <Pen d="M2080.5 358A115 115 0 0 1 2310.5 358V507" show={1.8} hide={0} />
          </g>
        </svg>
      </span>
    </a>
  );
}
