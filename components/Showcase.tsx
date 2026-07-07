"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Reveal } from "./Reveal";

const SHOTS = [
  {
    key: "cockpit",
    img: "/shots/main-page.png",
    name: "The cockpit",
    desc: "The real Claude Code TUI at home. Session tabs, a live context meter and running cost in the title bar, and every panel one click away.",
  },
  {
    key: "editor",
    img: "/shots/files-page.png",
    name: "Files and editor",
    desc: "A proper tree with git letters and colored icons, plus a multi-tab Monaco editor, the same engine VS Code uses. Read what Claude wrote, fix a line, save.",
  },
  {
    key: "git",
    img: "/shots/git-diff.png",
    name: "Git, diffs and history",
    desc: "Every change as a side-by-side diff, AI-written commit messages, a secret scan before each commit, and checkpoints you can rewind to.",
  },
  {
    key: "mcp",
    img: "/shots/mcp-hub.png",
    name: "MCP hub",
    desc: "Every MCP server your project uses, with health dots, one-click adds for popular ones, and no JSON hand-editing.",
  },
  {
    key: "preview",
    img: "/shots/preview.png",
    name: "Live preview",
    desc: "Your site inside the app the moment a dev server starts. Device frames, auto-reload on save, and a public tunnel with a QR code.",
  },
  {
    key: "market",
    img: "/shots/marketplace.png",
    name: "The Bazaar",
    desc: "A curated marketplace of MCP servers, plugins, agents and tools. One click to install, shipped with the app, no telemetry.",
  },
  {
    key: "templates",
    img: "/shots/template.png",
    name: "Templates",
    desc: "Scaffold a Vite, Next.js or Svelte starter and land in a fresh Claude session inside it, kickoff prompt included.",
  },
  {
    key: "cost",
    img: "/shots/price.png",
    name: "Cost history",
    desc: "A leaderboard of tokens and dollars across every project, read from Claude's own transcripts. Know exactly where your usage goes.",
  },
  {
    key: "subagents",
    img: "/shots/headless-task.png",
    name: "Headless sub-agents",
    desc: "Fork a scoped background Claude for tests, docs or refactors. Pick the model, watch it stream, kill it any time. Your main context stays clean.",
  },
  {
    key: "vault",
    img: "/shots/env.png",
    name: "Secrets vault",
    desc: "Per-project secrets, AES-256-GCM encrypted outside the repo. Raw keys never sit in Claude's context; .env is written only when needed.",
  },
  {
    key: "terminal",
    img: "/shots/terminal-1.png",
    name: "The terminal panel",
    desc: "Real PowerShell tabs that slide up under the session. Kill a stuck server yourself instead of spending tokens asking Claude to do it.",
  },
];

const AUTO_MS = 4200;

export function Showcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  }, []);

  useEffect(() => {
    if (paused) {
      stop();
      return;
    }
    timer.current = setInterval(() => {
      setActive((a) => (a + 1) % SHOTS.length);
    }, AUTO_MS);
    return stop;
  }, [paused, stop]);

  const pick = (i: number) => {
    setActive(i);
    setPaused(true);
  };

  return (
    <section id="screenshots" className="mx-auto max-w-6xl px-6 pb-8 pt-28 sm:pt-36">
      <Reveal>
        <p className="mono-label mb-4">A look inside</p>
        <h2 className="max-w-2xl text-balance text-[32px] font-medium leading-tight tracking-tight text-ink-emphasis sm:text-[44px]">
          One window, every{" "}
          <em className="font-serif italic text-red">room</em> of the house
        </h2>
      </Reveal>

      {/* desktop: list left, shot right */}
      <Reveal className="mt-12 hidden gap-8 lg:grid lg:grid-cols-[300px_1fr]">
        <div className="flex flex-col">
          {SHOTS.map((s, i) => (
            <button
              key={s.key}
              onClick={() => pick(i)}
              className={`relative rounded-xl px-4 py-2.5 text-left transition-colors ${
                active === i ? "bg-surface-1" : "hover:bg-surface-1/50"
              }`}
            >
              <span
                className={`absolute left-0 top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-full bg-red transition-opacity ${
                  active === i ? "opacity-100" : "opacity-0"
                }`}
              />
              <span
                className={`block text-[14px] font-medium tracking-tight transition-colors ${
                  active === i ? "text-ink-emphasis" : "text-ink-muted"
                }`}
              >
                {s.name}
              </span>
              {active === i && (
                <span className="panel-in mt-1 block text-[12.5px] leading-relaxed text-ink-muted">
                  {s.desc}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="relative aspect-[1918/1047] self-start">
          {SHOTS.map((s, i) => (
            <div
              key={s.key}
              className={`shot absolute inset-0 ${active === i ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <Shot img={s.img} name={s.name} priority={i === 0} />
            </div>
          ))}
        </div>
      </Reveal>

      {/* mobile and tablet: swipeable cards, nothing gets squashed */}
      <div className="mt-10 lg:hidden">
        <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4">
          {SHOTS.map((s) => (
            <div key={s.key} className="w-[88%] max-w-[400px] shrink-0 snap-center">
              <div className="aspect-[1918/1047]">
                <Shot img={s.img} name={s.name} />
              </div>
              <h3 className="mt-3 text-[15px] font-medium text-ink-emphasis">{s.name}</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-muted">{s.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-1 text-center text-[11px] text-ink-disabled">swipe →</p>
      </div>
    </section>
  );
}

function Shot({ img, name, priority = false }: { img: string; name: string; priority?: boolean }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-line bg-[#0e0e0e]">
      <Image
        src={img}
        alt={`Daedalus screenshot: ${name}`}
        fill
        sizes="(max-width: 1024px) 88vw, 780px"
        className="object-cover"
        priority={priority}
      />
    </div>
  );
}
