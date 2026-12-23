export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mx-auto flex max-w-[1200px] flex-col items-center gap-1.5 px-6 pb-9 pt-5 text-center font-mono text-[11px] text-mute md:flex-row md:flex-wrap md:justify-between md:gap-3 md:px-8 md:pb-12 md:pt-8 md:text-[13px]">
      <span>© {year} Salil Rajkarnikar</span>
      <span>Web developer · working with businesses worldwide</span>
      <a href="#top" className="inline-flex min-h-11 items-center gap-1.5 text-[12px] font-medium text-wine no-underline md:text-[13px]">
        <span className="relative inline-block pb-px">
          Back to top
          <svg className="absolute -bottom-1 left-0 h-[7px] w-full" viewBox="0 0 100 8" preserveAspectRatio="none" fill="none" stroke="#8C2B42" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path vectorEffect="non-scaling-stroke" d="M2 5.5C32 1.5 66 7 98 3" />
          </svg>
        </span>
        {/* wobbly arrow, rotated to point up */}
        <svg width="1em" height="1.7em" viewBox="0 0 22 38" fill="none" stroke="#8C2B42" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
          <g transform="translate(0 38) rotate(-90)">
            <path d="M2 12C6 9 9 9 13 11.5C17 14 21 13.5 25 11.5C28 10.2 31.5 10.2 35 10.5" />
            <path d="M28.5 4.5C31 6.6 33.1 8.6 35.5 10.5C33.1 12.3 31.1 14 28.7 16.5" />
          </g>
        </svg>
      </a>
    </footer>
  );
}
