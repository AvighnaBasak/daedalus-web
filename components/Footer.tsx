import Image from "next/image";
import { Reveal } from "./Reveal";

export function Footer() {
  return (
    <footer className="relative mt-28 overflow-hidden pb-10 pt-16">
      <Reveal>
        <div className="mx-auto flex max-w-6xl flex-col items-center px-6 text-center">
          <Image
            src="/logo-mark.png"
            alt="Daedalus"
            width={44}
            height={44}
            className="rounded-xl"
          />
          <p className="mt-5 font-serif text-[22px] italic text-ink-secondary sm:text-[26px]">
            Built for the builder of labyrinths.
          </p>
          <p className="mt-2 max-w-md text-[13px] leading-relaxed text-ink-disabled">
            Daedalus houses the Claude Code CLI, which remains Anthropic&apos;s
            tool. This project simply gives it somewhere nice to live.
          </p>

          <nav className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[13px] text-ink-muted">
            <a
              className="transition-colors hover:text-ink-emphasis"
              href="https://github.com/AvighnaBasak/Daedalus"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="transition-colors hover:text-ink-emphasis"
              href="https://github.com/AvighnaBasak/Daedalus/issues"
              target="_blank"
              rel="noreferrer"
            >
              Report an issue
            </a>
            <a
              className="transition-colors hover:text-ink-emphasis"
              href="https://github.com/AvighnaBasak/Daedalus/blob/main/LICENSE"
              target="_blank"
              rel="noreferrer"
            >
              License
            </a>
            <a
              className="transition-colors hover:text-ink-emphasis"
              href="https://claude.com/product/claude-code"
              target="_blank"
              rel="noreferrer"
            >
              Claude Code
            </a>
          </nav>

          <p className="mono-label mt-10">
            © 2026 Avighna Basak · AGPL-3.0 · Made in the maze
          </p>
        </div>
      </Reveal>

      {/* huge faded wordmark, purely decorative */}
      <p
        aria-hidden
        className="pointer-events-none mt-14 select-none whitespace-nowrap text-center font-serif text-[18vw] italic leading-none text-white/[0.025]"
      >
        Daedalus
      </p>
    </footer>
  );
}
