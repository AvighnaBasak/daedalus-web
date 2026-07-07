"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const GITHUB = "https://github.com/AvighnaBasak/Daedalus";

/**
 * Floating pill header. Transparent at the top of the page, gains a matte
 * glass background once you scroll.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <div
        className={`flex w-full max-w-5xl items-center gap-2 rounded-full border px-4 py-2.5 transition-all duration-300 sm:gap-6 ${
          scrolled
            ? "border-line bg-[rgba(10,10,10,0.72)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5">
          <Image
            src="/logo-mark.png"
            alt="Daedalus logo"
            width={26}
            height={26}
            className="rounded-[6px]"
            priority
          />
          <span className="text-[15px] font-medium tracking-tight text-ink-emphasis">
            Daedalus
          </span>
        </a>

        <nav className="ml-auto hidden items-center gap-1 md:flex">
          {[
            ["Product", "#product"],
            ["Features", "#features"],
            ["Screenshots", "#screenshots"],
            ["Download", "#download"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-3 py-1.5 text-[13px] text-ink-muted transition-colors hover:text-ink-emphasis"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-[13px] text-ink-secondary transition-colors hover:border-line-strong hover:text-ink-emphasis sm:flex"
          >
            <GitHubIcon />
            GitHub
          </a>
          <a
            href="#download"
            className="rounded-full bg-red px-3.5 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-red-hover"
          >
            Download
          </a>
        </div>
      </div>
    </header>
  );
}

export function GitHubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.9 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22l-.01 3.29c0 .32.22.7.83.57A12 12 0 0 0 12 .3Z" />
    </svg>
  );
}
