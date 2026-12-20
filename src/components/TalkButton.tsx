import type { MouseEventHandler, ReactNode } from "react";

type Props = {
  href?: string;
  children?: ReactNode;
  /** Placement/override classes (margins, width on small screens, etc.). */
  className?: string;
  /** Classes for the hand-drawn arrow, e.g. to hide it on small screens. */
  arrowClassName?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

/**
 * Gold "Let's talk" pill (190×52). On hover/focus-visible a wine marker
 * scribble (fixed size, centred) draws behind the label and arrow, then a white hand-drawn arrow (with a
 * looped tail) draws on top. Animation lives in globals.css (.talk-btn).
 */
export function TalkButton({
  href = "#contact",
  children = <>Let&rsquo;s talk</>,
  className = "",
  arrowClassName = "",
  onClick,
}: Props) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`talk-btn relative isolate inline-flex h-[52px] w-[190px] items-center justify-center gap-1.5 overflow-hidden rounded-full bg-gold font-nav text-[15px] font-semibold whitespace-nowrap text-white no-underline ${className}`}
    >
      <svg
        className="tb-scribble pointer-events-none absolute inset-0 -z-10 h-full w-full"
        viewBox="0 0 190 52"
        aria-hidden="true"
      >
        <path
          className="tb-ink"
          pathLength={1}
          d="M26 20C70 17 120 16 168 16C120 19 70 22 24 25C75 24 125 23 170 23C125 26 75 29 26 31C75 31 125 31 166 31C130 33 80 35 36 35"
          fill="none"
          stroke="#8C2B42"
          strokeOpacity={0.9}
          strokeWidth={15}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <span className="relative">{children}</span>

      <svg
        className={`tb-arrow pointer-events-none relative shrink-0 ${arrowClassName}`}
        width="50"
        height="22"
        viewBox="0 0 50 22"
        fill="none"
        stroke="#fff"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path
          className="tb-shaft"
          pathLength={1}
          d="M2 16C5 16 8 14 9 11.5C10 8.5 6 8 5.8 11C5.6 14.5 11 15 16 13.4C26 10.6 37 10.2 46.5 10.5"
        />
        <path className="tb-head" pathLength={1} d="M40 4.5C42.5 6.6 44.6 8.6 47 10.5C44.6 12.3 42.6 14 40.2 16.5" />
      </svg>
    </a>
  );
}
