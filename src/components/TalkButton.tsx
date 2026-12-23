import type { MouseEventHandler, ReactNode } from "react";

type Props = {
  href?: string;
  children?: ReactNode;
  /** Placement/override classes (margins, width on small screens, etc.). */
  className?: string;
  /** Classes for the hand-drawn arrow, e.g. to hide it on small screens. */
  arrowClassName?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  /** Render as a form submit <button> instead of a link. */
  submit?: boolean;
  disabled?: boolean;
};

/**
 * Gold "Let's talk" pill (190×52). On hover/focus-visible a wine marker
 * scribble (fixed size, centred) draws behind the label and arrow, then a white hand-drawn
 * wobbly arrow draws on top. Animation lives in globals.css (.talk-btn).
 */
export function TalkButton({
  href = "#contact",
  children = <>Let&rsquo;s talk</>,
  className = "",
  arrowClassName = "",
  onClick,
  submit = false,
  disabled = false,
}: Props) {
  const cls = `talk-btn relative isolate inline-flex h-[52px] w-[190px] items-center justify-center gap-1.5 overflow-hidden rounded-full bg-gold font-nav text-[15px] font-semibold whitespace-nowrap text-white no-underline ${submit ? "cursor-pointer border-0 p-0 disabled:opacity-60" : ""} ${className}`;
  const Tag = submit ? "button" : "a";
  const tagProps = submit
    ? { type: "submit" as const, disabled }
    : { href, onClick };
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag {...(tagProps as any)} className={cls}>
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
        width="38"
        height="22"
        viewBox="0 0 38 22"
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
          d="M2 12C6 9 9 9 13 11.5C17 14 21 13.5 25 11.5C28 10.2 31.5 10.2 35 10.5"
        />
        <path className="tb-head" pathLength={1} d="M28.5 4.5C31 6.6 33.1 8.6 35.5 10.5C33.1 12.3 31.1 14 28.7 16.5" />
      </svg>
    </Tag>
  );
}
