export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mx-auto flex max-w-[1200px] flex-col items-center gap-1.5 px-5 pb-9 pt-5 text-center font-mono text-[11px] text-mute md:flex-row md:flex-wrap md:justify-between md:gap-3 md:px-8 md:pb-12 md:pt-8 md:text-[13px]">
      <span>© {year} Salil Rajkarnikar</span>
      <span>Web developer · working with businesses worldwide</span>
      <a href="#top" className="inline-flex min-h-11 items-center text-[12px] font-medium text-wine underline underline-offset-4 md:text-[13px]">
        Back to top ↑
      </a>
    </footer>
  );
}
