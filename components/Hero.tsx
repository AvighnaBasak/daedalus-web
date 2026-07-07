import { Reveal } from "./Reveal";
import { GitHubIcon } from "./Header";

const GITHUB = "https://github.com/AvighnaBasak/Daedalus";
const DOWNLOAD =
  "https://github.com/AvighnaBasak/Daedalus/releases/latest/download/Daedalus_0.1.0_x64-setup.exe";

export function Hero() {
  return (
    <section id="top" className="hero-shade relative overflow-hidden pb-10 pt-36 sm:pt-44">
      <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <Reveal delay={80}>
          <h1 className="text-balance text-[42px] font-medium leading-[1.05] tracking-tight text-ink-emphasis sm:text-[64px] md:text-[76px]">
            A <em className="font-serif italic text-red">super-house</em>
            <br className="hidden sm:block" /> for Claude Code
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-[16px] leading-relaxed text-ink-muted sm:text-[17.5px]">
            A free, open source desktop cockpit that houses the real Claude
            Code CLI and wraps it in everything a power user needs.
          </p>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={DOWNLOAD}
              className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-red px-7 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-red-hover sm:w-auto"
            >
              <WindowsIcon />
              Download for Windows
            </a>
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2.5 rounded-full border border-line-strong px-7 py-3.5 text-[15px] text-ink-secondary transition-colors hover:border-[#4a4a4a] hover:text-ink-emphasis sm:w-auto"
            >
              <GitHubIcon size={16} />
              View on GitHub
            </a>
          </div>
        </Reveal>

        <Reveal delay={320}>
          <p className="mt-5 text-[12.5px] text-ink-disabled">
            v0.1.0 · Windows 10 and 11 · Needs the Claude Code CLI, Daedalus
            can install it for you
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function WindowsIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M3 5.1 10.5 4v7.6H3V5.1Zm0 13.8 7.5 1.1v-7.5H3v6.4ZM11.6 3.8 21 2.5v9.1h-9.4V3.8Zm0 16.4L21 21.5v-9h-9.4v7.7Z" />
    </svg>
  );
}
