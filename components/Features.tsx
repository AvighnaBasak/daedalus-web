import { Reveal } from "./Reveal";

const FEATURES: { title: string; points: string[] }[] = [
  {
    title: "The real terminal",
    points: [
      "The genuine Claude Code TUI over a native pty, full color, clickable links",
      "Multi-session tabs; agents never pause in the background",
      "Reopen a project and resume its last conversation",
      "Live status per session: idle, working, or needs you, with an optional chime",
      "Model switcher, one-click /compact, per-project snippets",
      "Drag any file or screenshot in and its path lands in the prompt",
    ],
  },
  {
    title: "Real shell terminals",
    points: [
      "PowerShell tabs docked at the bottom, one Ctrl+` away",
      "Start servers and kill stuck processes without spending Claude tokens",
      "Shells keep running while the panel is collapsed",
      "Same truecolor rendering as the main terminal",
    ],
  },
  {
    title: "Claude drives the house",
    points: [
      "A local bridge plus an auto-installed skill teach Claude the app itself",
      "It opens the preview, pops files into the editor, and sends you notes",
      "Dev servers are detected automatically; localhost links open in the preview",
      "The skill also teaches token-saving habits, like using your terminal panel",
    ],
  },
  {
    title: "A professional grade editor",
    points: [
      "File tree with colored icons and live git letters: M, U, A, D, R",
      "Multi-tab Monaco editor, the same engine VS Code uses; Ctrl+S saves",
      "Full syntax colors for about 30 languages on the matte black ground",
      "New file, new folder, rename and delete right in the tree",
    ],
  },
  {
    title: "Git superpowers",
    points: [
      "Inline diff viewer for every change, insertions and removals side by side",
      "Commit from the app, with an AI-written commit message button",
      "A secret scan runs over every diff before it lets you commit",
      "Checkpoint before a risky run, rewind the whole project in one click",
      "History graph with branches, tags and merge markers",
    ],
  },
  {
    title: "Parallel agents",
    points: [
      "Run several Claudes on the same repo, each isolated on its own git worktree",
      "A live board shows who is working, who is done, who is waiting on you",
      "The moment an agent needs a decision, its tab and card flag red",
    ],
  },
  {
    title: "Headless sub-agents",
    points: [
      "Fork a scoped background task: tests, docs, a refactor",
      "Pick the model, watch the output stream live, kill it any time",
      "Your main session's context stays completely untouched",
    ],
  },
  {
    title: "Bring your own brain",
    points: [
      "Claude subscription, free local models through Ollama, or any compatible API",
      "Live model catalogs, filtered to models that can actually drive Claude Code",
      "Zero API cost required; the cost display adapts to your provider",
    ],
  },
  {
    title: "Live preview",
    points: [
      "Your site inside the app, in desktop, phone and tablet frames",
      "Waits politely for the dev server instead of showing an error page",
      "Auto-reloads the moment Claude saves a file",
      "One-click public tunnel with a QR code so your phone can open it",
      "Shareable recap cards of your session stats",
    ],
  },
  {
    title: "Secrets and safety",
    points: [
      "Per-project vault, AES-256-GCM encrypted, stored outside the repo",
      "One click writes a git-ignored .env when a run actually needs it",
      "Lean context keeps Claude out of node_modules, dist and lockfiles",
    ],
  },
  {
    title: "The Bazaar",
    points: [
      "A curated marketplace of MCP servers, plugins, skills and tools",
      "MCP servers install with one click; plugins type themselves into your session",
      "Hand-picked entries shipped with the app; no telemetry, no remote calls",
      "Plus an MCP hub to manage what is already configured",
    ],
  },
  {
    title: "Desktop done right",
    points: [
      "A Rust core, roughly 7 MB installer and 75 MB of RAM",
      "Frameless matte black window with a thin red accent border",
      "Reopens your last project on launch and resumes the conversation",
      "Cost history leaderboard across every project you have touched",
      "Custom themes, and onboarding that installs the CLI for you",
    ],
  },
];

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 pb-8 pt-28 sm:pt-36">
      <Reveal>
        <p className="mono-label mb-4">Features</p>
        <h2 className="max-w-2xl text-balance text-[32px] font-medium leading-tight tracking-tight text-ink-emphasis sm:text-[44px]">
          Everything the terminal never{" "}
          <em className="font-serif italic text-red">showed</em> you
        </h2>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-muted sm:text-[16px]">
          Claude Code is brilliant and completely invisible. Daedalus keeps the
          brains and builds twelve rooms around them. This is the full tour.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 90}>
            <div>
              <span className="font-mono text-[11px] text-red">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-[17px] font-medium tracking-tight text-ink-emphasis">
                {f.title}
              </h3>
              <ul className="mt-2.5 space-y-1.5">
                {f.points.map((p) => (
                  <li key={p} className="flex gap-2 text-[13px] leading-relaxed text-ink-muted">
                    <span className="mt-[7px] h-[3px] w-[3px] shrink-0 rounded-full bg-red/70" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-serif text-[26px] italic leading-snug text-ink-secondary sm:text-[34px]">
            &ldquo;One window houses all of it. That is what makes it a
            super-house.&rdquo;
          </p>
          <p className="mono-label mt-5">
            Not Electron · ~7 MB installer · ~75 MB RAM · Zero API cost required
          </p>
        </div>
      </Reveal>
    </section>
  );
}
