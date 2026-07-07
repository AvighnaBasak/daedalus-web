"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  LayoutGrid,
  FileCode,
  GitCompare,
  Boxes,
  MonitorSmartphone,
  Store,
  LayoutTemplate,
  BarChart3,
  Bot,
  Lock,
  Palette,
  Settings,
  TerminalSquare,
  PanelBottom,
  Focus,
  Minimize2,
  ClipboardList,
  Settings2,
  Zap,
  Plus,
  X,
  RefreshCw,
  RotateCw,
  Save,
  FilePlus2,
  FolderPlus,
  Search,
  ExternalLink,
  Globe,
  QrCode,
  Monitor,
  Tablet,
  Smartphone,
  Sparkles,
  ChevronDown,
  ChevronRight,
  Folder,
  FileImage,
  Play,
  Loader2,
  Trash2,
  History,
  GitCommitHorizontal,
  Minus,
  Square,
} from "lucide-react";

/**
 * A faithful, interactive replica of the Daedalus cockpit, rebuilt from real
 * screenshots of the app. The terminal is typeable, the rail switches real
 * panels, and every header button does something. Sample data is fake; the
 * Bazaar entries are the real catalog.
 */

type View =
  | "terminal"
  | "board"
  | "files"
  | "git"
  | "mcp"
  | "preview"
  | "market"
  | "templates"
  | "cost"
  | "subagents"
  | "vault"
  | "theme"
  | "settings";

const RIGHT_DOCKS: View[] = ["git", "mcp", "preview"];
const OVERLAYS: View[] = [
  "board",
  "market",
  "templates",
  "cost",
  "subagents",
  "vault",
  "theme",
  "settings",
];

type Msg = { role: "user" | "claude"; text: string };

export function Simulation() {
  const [view, setView] = useState<View>("terminal");
  const [dockOpen, setDockOpen] = useState(false);
  const [menu, setMenu] = useState<null | "snippets" | "model" | "checkpoint">(null);
  const [model, setModel] = useState("Sonnet 4.5");
  const [ctx, setCtx] = useState(4);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const say = (text: string) => {
    setToast(text);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2400);
  };

  const send = (text: string) => {
    const t = text.trim();
    if (!t) return;
    setMsgs((m) => [...m, { role: "user", text: t }]);
    setCtx((c) => Math.min(96, c + 3));
    setTimeout(() => {
      setMsgs((m) => [...m, { role: "claude", text: "" }]);
    }, 550);
  };

  const compact = () => {
    setMenu(null);
    setCtx(4);
    setMsgs((m) => [...m, { role: "user", text: "/compact" }]);
    say("Context compacted");
  };

  const overlay = OVERLAYS.includes(view);
  const leftDock = view === "files";
  const rightDock = RIGHT_DOCKS.includes(view);

  const rail: { v: View; icon: typeof LayoutGrid; label: string }[] = [
    { v: "files", icon: FileCode, label: "Files & Editor" },
    { v: "git", icon: GitCompare, label: "Git · Diff & History" },
    { v: "mcp", icon: Boxes, label: "MCP Hub" },
    { v: "preview", icon: MonitorSmartphone, label: "Preview" },
    { v: "market", icon: Store, label: "Marketplace" },
    { v: "templates", icon: LayoutTemplate, label: "Templates" },
    { v: "cost", icon: BarChart3, label: "Cost history" },
    { v: "subagents", icon: Bot, label: "Sub-agents" },
    { v: "vault", icon: Lock, label: "Secrets vault" },
  ];

  return (
    <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
      <div
        className="relative flex flex-col overflow-hidden rounded-2xl border border-[rgba(229,72,77,0.5)] bg-bg text-left shadow-[0_60px_120px_-30px_rgba(0,0,0,0.9)]"
        onClick={() => menu && setMenu(null)}
      >
        {/* ============ title bar ============ */}
        <div className="flex h-10 shrink-0 items-center gap-3 border-b border-line px-3">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex items-center gap-2">
            <Image src="/logo-mark.png" alt="" width={17} height={17} className="rounded-[4px]" />
            <span className="mono-label !text-[10px] !text-ink-secondary">Daedalus</span>
          </div>
          <div className="flex items-center gap-2 rounded-md border border-line-strong bg-surface-1 px-2.5 py-1">
            <span className="status-pulse h-1.5 w-1.5 rounded-full bg-red" />
            <span className="text-[12px] font-medium text-ink-emphasis">my-app</span>
          </div>
          <Plus size={14} className="text-ink-disabled" />
          <div className="ml-auto flex items-center gap-3">
            <div className="hidden items-center gap-1.5 md:flex">
              <span className="mono-label !text-[9px]">ctx</span>
              <span className="h-1 w-16 overflow-hidden rounded-full bg-surface-3">
                <span
                  className="block h-full rounded-full bg-red transition-all duration-700"
                  style={{ width: `${ctx}%` }}
                />
              </span>
              <span className="font-mono text-[10px] tabular-nums text-ink-muted">{ctx}%</span>
            </div>
            <span className="hidden font-mono text-[11px] text-ink-secondary sm:inline">
              $0.0000
            </span>
            <span className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-ink-muted sm:inline">
              ⌘ K
            </span>
            <div className="hidden items-center gap-2.5 text-ink-disabled md:flex">
              <Minus size={13} />
              <Square size={11} />
              <X size={14} />
            </div>
          </div>
        </div>

        {/* ============ body ============ */}
        <div className="relative flex" style={{ height: "clamp(560px, 82vh, 820px)" }}>
          {/* rail */}
          <div className="flex w-11 shrink-0 flex-col items-center border-r border-line py-2 sm:w-12">
            <RailBtn
              active={view === "board"}
              label="Agent board"
              onClick={() => setView(view === "board" ? "terminal" : "board")}
            >
              <LayoutGrid size={17} />
            </RailBtn>
            <div className="my-1.5 h-px w-5 bg-line" />
            <div className="flex flex-col items-center gap-0.5 overflow-hidden">
              {rail.map(({ v, icon: Icon, label }) => (
                <RailBtn
                  key={v}
                  active={view === v}
                  label={label}
                  onClick={() => setView(view === v ? "terminal" : v)}
                >
                  <Icon size={17} />
                </RailBtn>
              ))}
            </div>
            <div className="mt-auto flex flex-col items-center gap-0.5">
              <RailBtn
                active={view === "theme"}
                label="Theme"
                onClick={() => setView(view === "theme" ? "terminal" : "theme")}
              >
                <Palette size={17} />
              </RailBtn>
              <RailBtn
                active={view === "settings"}
                label="Settings"
                onClick={() => setView(view === "settings" ? "terminal" : "settings")}
              >
                <Settings size={17} />
              </RailBtn>
            </div>
          </div>

          {/* main area */}
          <div className="relative flex min-w-0 flex-1">
            {/* left dock: files & editor */}
            {leftDock && <FilesDock onClose={() => setView("terminal")} />}

            {/* terminal column */}
            <div
              className={`flex min-w-0 flex-col ${
                leftDock ? "hidden flex-1 border-l border-line lg:flex" : "flex-1"
              } ${rightDock ? "hidden md:flex" : ""}`}
            >
              {/* session header */}
              <div className="relative flex h-9 shrink-0 items-center gap-2 border-b border-line px-3">
                <TerminalSquare size={12} className="text-ink-disabled" />
                <span className="mono-label !text-[9.5px]">Terminal · Claude</span>
                <span className="rounded border border-line px-1 py-px font-mono text-[8px] tracking-wider text-ink-muted">
                  ANTHROPIC
                </span>
                <span className="hidden truncate font-mono text-[10px] text-ink-disabled xl:inline">
                  C:\_C_\Users\my-app
                </span>
                <div className="ml-auto flex items-center gap-0.5">
                  <HeaderBtn
                    icon={<ClipboardList size={12} />}
                    label="Snippets"
                    onClick={(e) => {
                      e.stopPropagation();
                      setMenu(menu === "snippets" ? null : "snippets");
                    }}
                  />
                  <HeaderBtn
                    icon={<Settings2 size={12} />}
                    label="Model"
                    onClick={(e) => {
                      e.stopPropagation();
                      setMenu(menu === "model" ? null : "model");
                    }}
                  />
                  <HeaderBtn
                    icon={<Zap size={12} />}
                    label="Checkpoint"
                    onClick={(e) => {
                      e.stopPropagation();
                      setMenu(menu === "checkpoint" ? null : "checkpoint");
                    }}
                  />
                  <HeaderBtn icon={<Minimize2 size={12} />} label="Compact" onClick={compact} />
                  <button
                    onClick={() => setDockOpen((o) => !o)}
                    title="Terminal panel (Ctrl+`)"
                    className="rounded p-1.5 text-ink-disabled transition-colors hover:bg-surface-2 hover:text-ink"
                  >
                    <PanelBottom size={14} />
                  </button>
                  <button
                    onClick={() => say("Focus mode hides everything but the terminal")}
                    title="Focus mode"
                    className="hidden rounded p-1.5 text-ink-disabled transition-colors hover:bg-surface-2 hover:text-ink sm:block"
                  >
                    <Focus size={14} />
                  </button>
                </div>

                {/* header menus */}
                {menu === "snippets" && (
                  <Menu>
                    <MenuItem onClick={() => { setMenu(null); send("Fix every TypeScript error in src and run the build to confirm"); }}>
                      Fix TypeScript errors
                    </MenuItem>
                    <MenuItem onClick={() => { setMenu(null); send("Write unit tests for the files changed since the last commit"); }}>
                      Test changed files
                    </MenuItem>
                    <MenuItem onClick={() => { setMenu(null); say("Snippets live per project in the real app"); }}>
                      + New snippet
                    </MenuItem>
                  </Menu>
                )}
                {menu === "model" && (
                  <Menu>
                    {["Opus 4.5", "Sonnet 4.5", "Haiku 4.5"].map((m) => (
                      <MenuItem
                        key={m}
                        onClick={() => {
                          setModel(m);
                          setMenu(null);
                          say(`/model switched to ${m}`);
                        }}
                      >
                        <span className={m === model ? "text-red" : ""}>{m}</span>
                        {m === model && <span className="ml-auto text-red">✓</span>}
                      </MenuItem>
                    ))}
                  </Menu>
                )}
                {menu === "checkpoint" && (
                  <Menu>
                    <MenuItem onClick={() => { setMenu(null); say("Checkpoint saved · tracked + untracked files"); }}>
                      ◇ New checkpoint
                    </MenuItem>
                    <MenuItem onClick={() => { setMenu(null); say("Rewound to before fly speed change"); }}>
                      ↺ before fly speed change · 2m ago
                    </MenuItem>
                  </Menu>
                )}
              </div>

              {/* claude terminal */}
              <ClaudeTerminal msgs={msgs} model={model} onSend={send} />

              {/* bottom terminal panel */}
              {dockOpen && (
                <div className="shrink-0 border-t border-line">
                  <div className="flex items-center gap-2 px-3 py-1.5">
                    <TerminalSquare size={11} className="text-ink-disabled" />
                    <span className="mono-label !text-[9px]">Terminal</span>
                    <span className="rounded border border-line bg-surface-1 px-2 py-0.5 text-[10px] text-ink-secondary">
                      my-app
                    </span>
                    <Plus size={12} className="text-ink-disabled" />
                    <button onClick={() => setDockOpen(false)} className="ml-auto text-ink-disabled hover:text-ink">
                      <ChevronDown size={13} />
                    </button>
                  </div>
                  <div className="border-t border-line px-3.5 py-2 font-mono text-[11px]">
                    <span className="text-ink-secondary">PS C:\_C_\Users\my-app&gt;</span>
                    <span className="caret" />
                  </div>
                </div>
              )}
            </div>

            {/* right docks */}
            {view === "git" && <GitDock onClose={() => setView("terminal")} onToast={say} />}
            {view === "mcp" && <McpDock onClose={() => setView("terminal")} onToast={say} />}
            {view === "preview" && <PreviewDock onClose={() => setView("terminal")} />}

            {/* overlays */}
            {overlay && (
              <div className="panel-in absolute inset-0 z-10 overflow-y-auto bg-bg">
                <button
                  onClick={() => setView("terminal")}
                  className="absolute right-4 top-4 z-20 text-ink-disabled transition-colors hover:text-ink-emphasis"
                  aria-label="Close"
                >
                  <X size={16} />
                </button>
                {view === "board" && <BoardOverlay onFocus={() => setView("terminal")} />}
                {view === "market" && <MarketOverlay onToast={say} onType={(t) => { setView("terminal"); send(t); }} />}
                {view === "templates" && <TemplatesOverlay onToast={say} />}
                {view === "cost" && <CostOverlay />}
                {view === "subagents" && <SubagentsOverlay />}
                {view === "vault" && <VaultOverlay onToast={say} />}
                {view === "theme" && <ThemeOverlay onToast={say} />}
                {view === "settings" && <SettingsOverlay />}
              </div>
            )}
          </div>
        </div>

        {/* toast */}
        {toast && (
          <div className="toast-in absolute bottom-4 right-4 z-30 flex items-center gap-2 rounded-lg border border-line-strong bg-surface-2 px-3.5 py-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-red" />
            <span className="text-[12px] text-ink-secondary">{toast}</span>
          </div>
        )}
      </div>

      <p className="mt-4 text-center text-[12px] text-ink-disabled">
        A working little replica, rebuilt from the real app. Every icon on the
        rail opens its panel, and the terminal actually types back.
      </p>
    </div>
  );
}

/* ================= claude terminal ================= */

function ClaudeTerminal({
  msgs,
  model,
  onSend,
}: {
  msgs: Msg[];
  model: string;
  onSend: (t: string) => void;
}) {
  const [input, setInput] = useState("");
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [msgs]);

  return (
    <div className="flex min-h-0 flex-1 flex-col font-mono text-[11px] leading-[1.65] sm:text-[12px]">
      <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        {/* welcome box, claude-orange like the real CLI */}
        <div className="relative rounded-sm border border-[#d97757]/80 px-4 pb-4 pt-5">
          <span className="absolute -top-2 left-3 bg-bg px-1.5 text-[#d97757]">
            Claude Code v2.1.202
          </span>
          <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
            <div className="flex flex-col items-center gap-1.5 text-center">
              <span className="font-bold text-ink-emphasis">Welcome back!</span>
              <pre className="my-1 text-[13px] leading-[1.15] text-[#d97757]">
                {" ▐▛███▜▌\n▝▜█████▛▘\n  ▘▘ ▝▝"}
              </pre>
              <span className="text-[#d97757]">{model} · Claude Pro ·</span>
              <span className="text-[#d97757]">you@example.com&apos;s Organization</span>
              <span className="text-[#d97757]">C:\_C_\Users\my-app</span>
            </div>
            <div className="hidden border-l border-[#d97757]/50 pl-4 md:block">
              <p className="font-bold text-[#d97757]">Tips for getting started</p>
              <p className="text-ink">Run /init to create a CLAUDE.md file with instructions for Claude</p>
              <div className="my-2 h-px bg-[#d97757]/40" />
              <p className="font-bold text-[#d97757]">What&apos;s new</p>
              <p className="text-ink">Added a smarter plan mode for long tasks</p>
              <p className="text-ink">Faster startup and lower memory on Windows</p>
              <p className="italic text-[#d97757]">/release-notes for more</p>
            </div>
          </div>
        </div>

        <p className="mt-3 text-[#d9a05b]">
          ⚠ 2 MCP servers need authentication <span className="text-ink-disabled">· run /mcp</span>
        </p>

        <div className="mt-3 border-l-2 border-[#d97757]/70 pl-3 text-[#d97757]">
          <p>This terminal is part of the demo.</p>
          <p>Type anything below and press Enter.</p>
        </div>

        {msgs.map((m, i) =>
          m.role === "user" ? (
            <p key={i} className="mt-3">
              <span className="text-[#d97757]">❯</span>{" "}
              <span className="text-ink-emphasis">{m.text}</span>
            </p>
          ) : (
            <ClaudeReply key={i} />
          ),
        )}
      </div>

      {/* input */}
      <div className="shrink-0 px-4 pb-3">
        <div className="h-px bg-line-strong" />
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSend(input);
            setInput("");
          }}
          className="flex items-center gap-2 py-2"
        >
          <span className="text-[#d97757]">❯</span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="ask claude to build something…"
            className="min-w-0 flex-1 bg-transparent font-mono text-[12px] text-ink-emphasis caret-[#d97757] outline-none placeholder:text-ink-disabled"
          />
        </form>
        <div className="h-px bg-line-strong" />
        <div className="flex items-center pt-1.5 text-[10px] text-ink-disabled">
          <span>? for shortcuts · ⇤ for agents</span>
          <span className="ml-auto hidden sm:inline">
            <span className="text-[#d97757]">●</span> {model.split(" ")[0].toLowerCase()} · /model
          </span>
        </div>
      </div>
    </div>
  );
}

const REPLY_PRE = "To try Daedalus, download it ";
const REPLY_LINK = "here.";

function ClaudeReply() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= REPLY_PRE.length) return;
    const t = setTimeout(() => setN(n + 1), 26);
    return () => clearTimeout(t);
  }, [n]);
  const done = n >= REPLY_PRE.length;
  return (
    <p className="mt-2 text-ink">
      <span className="text-[#d97757]">●</span> {REPLY_PRE.slice(0, n)}
      {done ? (
        <a
          href="#download"
          className="text-[#d97757] underline decoration-[#d97757]/60 underline-offset-2 hover:text-[#e8926f]"
        >
          {REPLY_LINK}
        </a>
      ) : (
        <span className="caret" style={{ background: "#d97757" }} />
      )}
    </p>
  );
}

/* ================= shared bits ================= */

function RailBtn({
  children,
  active,
  label,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`relative flex h-8 w-8 items-center justify-center rounded-md transition-colors sm:h-9 sm:w-9 ${
        active ? "text-ink-emphasis" : "text-ink-disabled hover:bg-surface-2 hover:text-ink"
      }`}
    >
      <span
        className={`absolute left-[-7px] h-4 w-[2px] rounded-full bg-red transition-opacity ${
          active ? "opacity-100" : "opacity-0"
        }`}
      />
      {children}
    </button>
  );
}

function HeaderBtn({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: (e: React.MouseEvent) => void;
}) {
  return (
    <button
      onClick={onClick}
      className="hidden items-center gap-1.5 rounded px-2 py-1 text-[11px] text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink-emphasis sm:flex"
    >
      {icon}
      {label}
    </button>
  );
}

function Menu({ children }: { children: React.ReactNode }) {
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="absolute right-3 top-9 z-30 min-w-52 rounded-lg border border-line-strong bg-surface-2 p-1 shadow-[0_16px_40px_rgba(0,0,0,0.6)]"
    >
      {children}
    </div>
  );
}

function MenuItem({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center rounded-md px-2.5 py-1.5 text-left text-[12px] text-ink-secondary transition-colors hover:bg-surface-3 hover:text-ink-emphasis"
    >
      {children}
    </button>
  );
}

function DockHeader({ icon, title, onClose }: { icon: React.ReactNode; title: string; onClose: () => void }) {
  return (
    <div className="flex h-9 shrink-0 items-center gap-2 border-b border-line px-3">
      <span className="text-ink-disabled">{icon}</span>
      <span className="mono-label !text-[9.5px]">{title}</span>
      <button onClick={onClose} className="ml-auto text-ink-disabled transition-colors hover:text-ink-emphasis">
        <X size={14} />
      </button>
    </div>
  );
}

/* ================= files & editor dock ================= */

const CAMERA_LINES: React.ReactNode[] = [
  <><Kw>import</Kw> <Vr>math</Vr></>,
  <>&nbsp;</>,
  <><Kw>class</Kw> <Cl>Camera</Cl>:</>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;<Kw>def</Kw> <Fn>__init__</Fn>(<Sf>self</Sf>):</>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<Sf>self</Sf>.<Vr>x</Vr>: <Cl>float</Cl> = <Nm>0.0</Nm></>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<Sf>self</Sf>.<Vr>y</Vr>: <Cl>float</Cl> = <Nm>0.0</Nm></>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<Sf>self</Sf>.<Vr>pitch</Vr>: <Cl>float</Cl> = <Nm>0.0</Nm></>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<Sf>self</Sf>.<Vr>yaw</Vr>: <Cl>float</Cl> = <Nm>0.0</Nm></>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<Sf>self</Sf>.<Vr>speed</Vr>: <Cl>float</Cl> = <Nm>5.0</Nm>  <Cm># Reduced speed</Cm></>,
  <>&nbsp;</>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;<Kw>def</Kw> <Fn>get_direction</Fn>(<Sf>self</Sf>):</>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<Cm># Convert yaw/pitch to a forward vector</Cm></>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<Vr>yaw_rad</Vr> = <Vr>math</Vr>.<Fn>radians</Fn>(<Sf>self</Sf>.<Vr>yaw</Vr>)</>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<Vr>dx</Vr> = <Vr>math</Vr>.<Fn>sin</Fn>(<Vr>yaw_rad</Vr>)</>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<Vr>dy</Vr> = <Vr>math</Vr>.<Fn>sin</Fn>(<Vr>pitch_rad</Vr>)</>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<Kw>return</Kw> <Vr>dx</Vr>, <Vr>dy</Vr>, <Vr>dz</Vr></>,
];

const BLOCKS_LINES: React.ReactNode[] = [
  <Cm key="c"># Block registry for the demo world</Cm>,
  <><Vr>GRASS</Vr> = <Nm>1</Nm></>,
  <><Vr>DIRT</Vr> = <Nm>2</Nm></>,
  <><Vr>STONE</Vr> = <Nm>3</Nm></>,
  <>&nbsp;</>,
  <><Vr>TEXTURES</Vr> = {"{"}</>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;<Vr>GRASS</Vr>: (<Nm>0</Nm>, <Nm>0</Nm>),</>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;<Vr>DIRT</Vr>: (<Nm>1</Nm>, <Nm>0</Nm>),</>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;<Vr>STONE</Vr>: (<Nm>2</Nm>, <Nm>0</Nm>),</>,
  <>{"}"}</>,
  <>&nbsp;</>,
  <><Kw>def</Kw> <Fn>is_solid</Fn>(<Vr>block_id</Vr>):</>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;<Kw>return</Kw> <Vr>block_id</Vr> != <Nm>0</Nm></>,
];

function Kw({ children }: { children: React.ReactNode }) {
  return <span className="text-[#c586c0]">{children}</span>;
}
function Cl({ children }: { children: React.ReactNode }) {
  return <span className="text-[#4ec9b0]">{children}</span>;
}
function Fn({ children }: { children: React.ReactNode }) {
  return <span className="text-[#dcdcaa]">{children}</span>;
}
function Vr({ children }: { children: React.ReactNode }) {
  return <span className="text-[#9cdcfe]">{children}</span>;
}
function Sf({ children }: { children: React.ReactNode }) {
  return <span className="text-[#569cd6]">{children}</span>;
}
function Nm({ children }: { children: React.ReactNode }) {
  return <span className="text-[#b5cea8]">{children}</span>;
}
function Cm({ children }: { children: React.ReactNode }) {
  return <span className="italic text-[#6a9955]">{children}</span>;
}

function FilesDock({ onClose }: { onClose: () => void }) {
  const [file, setFile] = useState<"camera.py" | "blocks.py">("camera.py");
  const lines = file === "camera.py" ? CAMERA_LINES : BLOCKS_LINES;
  return (
    <div className="panel-in flex w-full flex-col lg:w-[52%]">
      <DockHeader icon={<FileCode size={12} />} title="Files & Editor" onClose={onClose} />
      <div className="flex min-h-0 flex-1">
        {/* tree */}
        <div className="hidden w-40 shrink-0 flex-col border-r border-line sm:flex">
          <div className="flex items-center gap-2 border-b border-line px-3 py-2">
            <span className="mono-label !text-[9px]">Files</span>
            <span className="ml-auto flex items-center gap-1.5 text-ink-disabled">
              <FilePlus2 size={11} />
              <FolderPlus size={11} />
              <RotateCw size={11} />
            </span>
          </div>
          <div className="flex-1 overflow-y-auto py-1.5 text-[11.5px] leading-[2]">
            <p className="flex items-center gap-1.5 px-3 text-ink-muted">
              <ChevronRight size={11} />
              <Folder size={12} className="text-[#d9a05b]" />
              __pycache__
            </p>
            {(["blocks.py", "camera.py"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFile(f)}
                className={`flex w-full items-center gap-1.5 px-3 pl-7 text-left ${
                  file === f ? "bg-surface-2 text-ink-emphasis" : "text-ink-muted hover:text-ink"
                }`}
              >
                <FileCode size={12} className="text-[#569cd6]" />
                {f}
                {f === "camera.py" && <span className="ml-auto text-[10px] text-[#d9a05b]">M</span>}
              </button>
            ))}
            <p className="flex items-center gap-1.5 px-3 pl-7 text-ink-muted">
              <FileCode size={12} className="text-[#569cd6]" />
              main.py
            </p>
            <p className="flex items-center gap-1.5 px-3 pl-7 text-ink-muted">
              <FileImage size={12} className="text-[#c586c0]" />
              textures.png
            </p>
            <p className="flex items-center gap-1.5 px-3 pl-7 text-ink-muted">
              <FileCode size={12} className="text-[#569cd6]" />
              world.py
              <span className="ml-auto text-[10px] text-[#5fb573]">U</span>
            </p>
          </div>
        </div>
        {/* editor */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-8 shrink-0 items-center border-b border-line">
            {(["blocks.py", "camera.py"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFile(f)}
                className={`flex h-full items-center gap-1.5 border-r border-line px-3 text-[11px] ${
                  file === f ? "bg-surface-1 text-ink-emphasis" : "text-ink-disabled hover:text-ink"
                }`}
              >
                {f}
                {file === f && <X size={10} className="text-ink-disabled" />}
              </button>
            ))}
            <span className="ml-auto flex items-center gap-1 pr-3 text-[10.5px] text-ink-disabled">
              <Save size={11} />
              Save
            </span>
          </div>
          <div className="min-h-0 flex-1 overflow-auto px-1 py-2 font-mono text-[11px] leading-[1.75]">
            {lines.map((l, i) => (
              <div key={i} className="flex">
                <span className="w-8 shrink-0 select-none pr-3 text-right text-ink-disabled/50">
                  {i + 1}
                </span>
                <span className="whitespace-pre">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= git dock ================= */

function GitDock({ onClose, onToast }: { onClose: () => void; onToast: (t: string) => void }) {
  const [tab, setTab] = useState<"changes" | "history">("changes");
  const [msg, setMsg] = useState("");
  const [committed, setCommitted] = useState(false);
  return (
    <div className="panel-in flex w-full flex-col border-l border-line md:w-[46%]">
      <DockHeader icon={<GitCompare size={12} />} title="Git · Diff & History" onClose={onClose} />
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <button
          onClick={() => setTab("changes")}
          className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] ${
            tab === "changes" ? "bg-surface-2 text-ink-emphasis" : "text-ink-muted"
          }`}
        >
          <GitCommitHorizontal size={12} />
          Changes
        </button>
        <button
          onClick={() => setTab("history")}
          className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] ${
            tab === "history" ? "bg-surface-2 text-ink-emphasis" : "text-ink-muted"
          }`}
        >
          <History size={12} />
          History
        </button>
      </div>

      {tab === "changes" ? (
        <>
          <div className="flex items-center gap-2 px-3 py-2">
            <span className="mono-label !text-[9px]">{committed ? "0 changed" : "2 changed"}</span>
            <RefreshCw size={11} className="ml-auto text-ink-disabled" />
          </div>
          {committed ? (
            <p className="px-3 py-6 text-center text-[12px] text-ink-disabled">Working tree clean</p>
          ) : (
            <div className="min-h-0 flex-1 overflow-y-auto px-3">
              <p className="flex items-center gap-2 py-1 text-[12px] text-ink-secondary">
                camera.py <span className="ml-auto font-mono text-[10px] text-[#d9a05b]">M</span>
              </p>
              <div className="mb-2 overflow-hidden rounded-md border border-line font-mono text-[10.5px] leading-[1.7]">
                <p className="border-b border-line bg-surface-1 px-2.5 py-1 text-ink-disabled">
                  @@ -6,7 +6,8 @@ class Camera
                </p>
                <div className="px-2.5 py-1.5">
                  <p className="text-ink-disabled">&nbsp;&nbsp;self.yaw: float = 0.0</p>
                  <p className="bg-[rgba(229,72,77,0.10)] text-[#e57373]">- self.speed: float = 12.0</p>
                  <p className="bg-[rgba(95,181,115,0.10)] text-[#5fb573]">+ self.speed: float = 5.0  # Reduced speed</p>
                  <p className="bg-[rgba(95,181,115,0.10)] text-[#5fb573]">+ self.pitch = max(-89.0, min(89.0, self.pitch))</p>
                </div>
              </div>
              <p className="flex items-center gap-2 py-1 text-[12px] text-ink-secondary">
                world.py <span className="ml-auto font-mono text-[10px] text-[#5fb573]">U</span>
              </p>
            </div>
          )}
          <div className="shrink-0 border-t border-line p-3">
            <textarea
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="Commit message…"
              rows={2}
              className="w-full resize-none rounded-md border border-line bg-surface-1 px-2.5 py-2 text-[11.5px] text-ink-emphasis outline-none placeholder:text-ink-disabled"
            />
            <div className="mt-2 flex items-center justify-end gap-2">
              <button
                onClick={() => setMsg("fix: clamp camera pitch and slow fly speed")}
                className="flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 text-[11px] text-ink-muted transition-colors hover:text-ink-emphasis"
              >
                <Sparkles size={11} />
                Generate
              </button>
              <button
                onClick={() => {
                  setCommitted(true);
                  setMsg("");
                  onToast("Committed 2 files · secrets scan passed");
                }}
                className="rounded-md bg-red px-3 py-1.5 text-[11px] font-medium text-white transition-colors hover:bg-red-hover"
              >
                Commit
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="min-h-0 flex-1 overflow-y-auto p-3 text-[11.5px]">
          {[
            ["fix: clamp camera pitch and slow fly speed", "main", "2m ago"],
            ["feat: greedy chunk meshing", "", "1h ago"],
            ["feat: block registry and textures", "", "3h ago"],
            ["init", "", "2d ago"],
          ].map(([m, badge, when]) => (
            <div key={m as string} className="flex items-center gap-2.5 py-1.5">
              <span className="h-2 w-2 shrink-0 rounded-full border border-red bg-bg" />
              <span className="truncate text-ink-secondary">{m}</span>
              {badge && (
                <span className="rounded border border-line px-1 py-px font-mono text-[9px] text-ink-muted">
                  {badge}
                </span>
              )}
              <span className="ml-auto shrink-0 text-[10px] text-ink-disabled">{when}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ================= mcp dock ================= */

const BASE_SERVERS = [
  ["hyperion-search", "stdio · local"],
  ["atlas-memory", "stdio · local"],
  ["quill-docs", "sse · remote"],
  ["argus-vision", "stdio · local"],
];

function McpDock({ onClose, onToast }: { onClose: () => void; onToast: (t: string) => void }) {
  const [servers, setServers] = useState(BASE_SERVERS);
  const add = (name: string) => {
    if (servers.some(([n]) => n === name)) return onToast(`${name} is already configured`);
    setServers((s) => [...s, [name, "stdio · local"]]);
    onToast(`Added ${name}`);
  };
  return (
    <div className="panel-in flex w-full flex-col border-l border-line md:w-[46%]">
      <DockHeader icon={<Boxes size={12} />} title="MCP Hub" onClose={onClose} />
      <div className="flex items-center gap-2 px-3 py-2.5">
        <span className="text-[11.5px] text-ink-disabled">my-app</span>
        <button className="ml-auto flex items-center gap-1.5 text-[11px] text-ink-muted hover:text-ink-emphasis">
          <RefreshCw size={11} />
          Refresh
        </button>
        <button
          onClick={() => add("custom-server")}
          className="flex items-center gap-1 rounded-md bg-red px-2.5 py-1.5 text-[11px] font-medium text-white transition-colors hover:bg-red-hover"
        >
          <Plus size={11} />
          Add server
        </button>
      </div>
      <p className="mono-label px-3 !text-[9px]">Popular servers</p>
      <div className="flex flex-wrap gap-1.5 px-3 py-2">
        {["filesystem", "memory", "github"].map((n) => (
          <button
            key={n}
            onClick={() => add(n)}
            className="flex items-center gap-1 rounded-md border border-line px-2 py-1 text-[11px] text-ink-muted transition-colors hover:border-line-strong hover:text-ink-emphasis"
          >
            <Plus size={10} />
            {n}
          </button>
        ))}
      </div>
      <div className="min-h-0 flex-1 space-y-1.5 overflow-y-auto p-3">
        {servers.map(([name, kind]) => (
          <div key={name} className="flex items-center gap-2.5 rounded-lg border border-line bg-surface-1 px-3 py-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4a4a4a]" />
            <div>
              <p className="text-[12px] text-ink-emphasis">{name}</p>
              <p className="text-[10.5px] text-ink-disabled">{kind}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================= preview dock ================= */

function PreviewDock({ onClose }: { onClose: () => void }) {
  const [device, setDevice] = useState<"desktop" | "tablet" | "phone">("desktop");
  const [tunnel, setTunnel] = useState(false);
  const width = device === "desktop" ? "100%" : device === "tablet" ? "min(340px,100%)" : "min(230px,100%)";
  return (
    <div className="panel-in flex w-full flex-col border-l border-line md:w-[46%]">
      <DockHeader icon={<MonitorSmartphone size={12} />} title="Preview" onClose={onClose} />
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-1.5">
        <span className="flex items-center gap-1.5 rounded-md border border-line bg-surface-1 px-2 py-1 text-[10.5px] text-ink-secondary">
          <Globe size={10} className="text-ink-disabled" />
          localhost:3000
        </span>
        <Plus size={12} className="text-ink-disabled" />
      </div>
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-1.5">
        {(
          [
            ["desktop", Monitor],
            ["tablet", Tablet],
            ["phone", Smartphone],
          ] as const
        ).map(([d, Icon]) => (
          <button
            key={d}
            onClick={() => setDevice(d)}
            className={`rounded p-1.5 transition-colors ${
              device === d ? "bg-surface-2 text-ink-emphasis" : "text-ink-disabled hover:text-ink"
            }`}
          >
            <Icon size={13} />
          </button>
        ))}
        <span className="min-w-0 flex-1 truncate rounded-md border border-line bg-surface-1 px-2.5 py-1 font-mono text-[10.5px] text-ink-secondary">
          http://localhost:3000
        </span>
        <RotateCw size={12} className="hidden text-ink-disabled sm:block" />
        <ExternalLink size={12} className="hidden text-ink-disabled sm:block" />
        <div className="relative">
          <button
            onClick={() => setTunnel((t) => !t)}
            className="flex items-center gap-1.5 rounded-md border border-line px-2 py-1 text-[10.5px] text-ink-muted transition-colors hover:text-ink-emphasis"
          >
            <QrCode size={11} />
            Tunnel
          </button>
          {tunnel && (
            <div className="toast-in absolute right-0 top-8 z-20 rounded-lg border border-line-strong bg-surface-2 p-3">
              <FakeQr />
              <p className="mt-2 whitespace-nowrap font-mono text-[10px] text-ink-muted">
                https://d1a2-demo.ngrok.app
              </p>
            </div>
          )}
        </div>
      </div>
      {/* fake page */}
      <div className="flex min-h-0 flex-1 items-start justify-center overflow-y-auto bg-[#0d0d0d] p-3">
        <div style={{ width }} className="overflow-hidden rounded-lg border border-line bg-[#101010] transition-all duration-300">
          <div className="flex items-center justify-between border-b border-line px-3 py-2">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red" />
              <span className="h-2 w-10 rounded-full bg-surface-3" />
            </span>
            <span className="flex gap-1.5">
              <span className="h-2 w-6 rounded-full bg-surface-3" />
              <span className="h-2 w-6 rounded-full bg-surface-3" />
            </span>
          </div>
          <div className="flex flex-col items-center px-5 pb-4 pt-6 text-center">
            <span className="h-3 w-3/5 rounded-full bg-[#2e2e2e]" />
            <span className="mt-2 h-3 w-2/5 rounded-full bg-[#242424]" />
            <span className="mt-3.5 h-2 w-4/5 rounded-full bg-surface-3" />
            <span className="mt-1.5 h-2 w-3/5 rounded-full bg-surface-3" />
            <span className="mt-4 h-6 w-20 rounded-full bg-red/80" />
          </div>
          <div className={`grid gap-2 px-5 pb-5 ${device === "phone" ? "grid-cols-1" : "grid-cols-3"}`}>
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-md border border-line p-2.5">
                <span className="block h-2 w-10 rounded-full bg-[#2a2a2a]" />
                <span className="mt-1.5 block h-1.5 w-full rounded-full bg-surface-3" />
                <span className="mt-1 block h-1.5 w-3/4 rounded-full bg-surface-3" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const QR = [
  "111000101101110001",
  "100010110010010001",
  "101110100110111011",
  "100010011000100010",
  "111011101011101110",
  "000101100100011000",
  "110110011011010101",
  "011000110001100110",
  "101101001110011010",
  "110010111010110001",
  "010111000101001101",
  "111001101100110111",
];

function FakeQr() {
  return (
    <div className="grid w-fit grid-cols-[repeat(18,5px)] overflow-hidden rounded bg-white p-1.5">
      {QR.flatMap((row, y) =>
        row.split("").map((c, x) => (
          <span key={`${x}-${y}`} className="h-[5px] w-[5px]" style={{ background: c === "1" ? "#111" : "#fff" }} />
        )),
      )}
    </div>
  );
}

/* ================= overlays ================= */

function OverlayShell({
  label,
  title,
  icon,
  desc,
  children,
}: {
  label: string;
  title: string;
  icon?: React.ReactNode;
  desc?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-10 sm:px-10">
      <p className="mono-label">{label}</p>
      <h3 className="mt-2 flex items-center gap-2.5 text-[22px] tracking-tight text-ink-emphasis">
        {icon}
        {title}
      </h3>
      {desc && <p className="mt-2 max-w-xl text-[12.5px] leading-relaxed text-ink-muted">{desc}</p>}
      <div className="mt-6">{children}</div>
    </div>
  );
}

function BoardOverlay({ onFocus }: { onFocus: () => void }) {
  return (
    <OverlayShell label="Agent board" title="Every agent, one glance">
      <div className="grid gap-3 sm:grid-cols-2">
        <button onClick={onFocus} className="rounded-xl border border-line bg-surface-1 p-4 text-left transition-colors hover:border-line-strong">
          <div className="flex items-center gap-2">
            <span className="status-pulse h-2 w-2 rounded-full bg-red" />
            <span className="text-[13px] font-medium text-ink-emphasis">my-app</span>
            <span className="ml-auto rounded border border-line px-1.5 py-px font-mono text-[9px] text-ink-muted">main</span>
          </div>
          <p className="mt-2 text-[11.5px] text-ink-muted">working · building the pricing page</p>
          <p className="mt-2 font-mono text-[10px] text-ink-disabled">ctx 24% · $0.0000 · 2m ago</p>
        </button>
        <button onClick={onFocus} className="rounded-xl border border-red/40 bg-surface-1 p-4 text-left transition-colors hover:border-red/70">
          <div className="flex items-center gap-2">
            <span className="status-pulse h-2 w-2 rounded-full bg-red" />
            <span className="text-[13px] font-medium text-ink-emphasis">api-hotfix</span>
            <span className="ml-auto rounded border border-line px-1.5 py-px font-mono text-[9px] text-ink-muted">wt/api-hotfix</span>
          </div>
          <p className="mt-2 text-[11.5px] text-red">needs you · permission prompt waiting</p>
          <p className="mt-2 font-mono text-[10px] text-ink-disabled">ctx 61% · $0.0000 · isolated worktree</p>
        </button>
      </div>
      <p className="mt-4 text-[11.5px] text-ink-disabled">
        Each card is a live session. Isolated ones run on their own git worktree so agents never collide.
      </p>
    </OverlayShell>
  );
}

/* --- the Bazaar: real catalog entries --- */

type MarketItem = {
  name: string;
  cat: "MCP servers" | "Plugins & hooks" | "Tools";
  desc: string;
  cmd: string;
  action: "add" | "type" | "copy";
};

const MARKET: MarketItem[] = [
  { name: "Filesystem", cat: "MCP servers", desc: "Read/write files with scoped access. The official reference server.", cmd: "npx -y @modelcontextprotocol/server-filesystem .", action: "add" },
  { name: "Memory", cat: "MCP servers", desc: "Persistent knowledge-graph memory across sessions (official).", cmd: "npx -y @modelcontextprotocol/server-memory", action: "add" },
  { name: "GitHub", cat: "MCP servers", desc: "Repos, issues, PRs, code search. Needs a token in the env.", cmd: "npx -y @modelcontextprotocol/server-github", action: "add" },
  { name: "Sequential Thinking", cat: "MCP servers", desc: "Structured step-by-step reasoning scratchpad (official).", cmd: "npx -y @modelcontextprotocol/server-sequential-thinking", action: "add" },
  { name: "Playwright", cat: "MCP servers", desc: "Microsoft's browser automation: navigate, click, screenshot.", cmd: "npx -y @playwright/mcp", action: "add" },
  { name: "Context7", cat: "MCP servers", desc: "Fresh, version-correct docs for any library, straight into context.", cmd: "npx -y @upstash/context7-mcp", action: "add" },
  { name: "CC Safety Net", cat: "Plugins & hooks", desc: "Blocks catastrophic commands (rm -rf, force push) before they run.", cmd: "/plugin marketplace add kenryu42/cc-marketplace", action: "type" },
  { name: "ccusage", cat: "Tools", desc: "Token and cost reports for Claude Code from your local transcripts.", cmd: "npx ccusage", action: "copy" },
  { name: "Dev Browser", cat: "Tools", desc: "A persistent browser Claude can drive across prompts.", cmd: "github.com/sawyerhood/dev-browser", action: "copy" },
];

function MarketOverlay({
  onToast,
  onType,
}: {
  onToast: (t: string) => void;
  onType: (t: string) => void;
}) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<"All" | MarketItem["cat"]>("All");
  const [done, setDone] = useState<Set<string>>(new Set());
  const items = MARKET.filter(
    (i) =>
      (cat === "All" || i.cat === cat) &&
      (q === "" || (i.name + i.desc).toLowerCase().includes(q.toLowerCase())),
  );
  return (
    <OverlayShell
      label="Marketplace"
      title="The Bazaar"
      icon={<Store size={20} className="text-ink-muted" />}
      desc="Hand-picked MCP servers, plugins, agents, and tools for Claude Code. MCP servers install with one click; plugins type their install command into your live session."
    >
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex min-w-44 flex-1 items-center gap-2 rounded-md border border-line bg-surface-1 px-2.5 py-1.5">
          <Search size={12} className="text-ink-disabled" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search the catalog…"
            className="w-full bg-transparent text-[12px] text-ink-emphasis outline-none placeholder:text-ink-disabled"
          />
        </div>
        {(["All", "MCP servers", "Plugins & hooks", "Tools"] as const).map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-md border px-2.5 py-1.5 text-[11px] transition-colors ${
              cat === c
                ? "border-line-strong bg-surface-2 text-ink-emphasis"
                : "border-line text-ink-muted hover:text-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-3 pb-4 sm:grid-cols-2">
        {items.map((i) => (
          <div key={i.name} className="flex flex-col rounded-xl border border-line bg-surface-1 p-4">
            <p className="text-[13px] font-medium text-ink-emphasis">{i.name}</p>
            <p className="mono-label mt-0.5 !text-[8.5px]">{i.cat}</p>
            <p className="mt-2 text-[11.5px] leading-relaxed text-ink-muted">{i.desc}</p>
            <p className="mt-2.5 truncate rounded-md border border-line bg-bg px-2 py-1.5 font-mono text-[10px] text-ink-disabled">
              {i.cmd}
            </p>
            <div className="mt-3">
              {done.has(i.name) ? (
                <span className="text-[11.5px] text-ink-disabled">✓ {i.action === "copy" ? "Copied" : "Installed"}</span>
              ) : (
                <button
                  onClick={() => {
                    setDone((s) => new Set(s).add(i.name));
                    if (i.action === "add") onToast(`${i.name} registered with the MCP hub`);
                    if (i.action === "type") onType(i.cmd);
                    if (i.action === "copy") {
                      void navigator.clipboard?.writeText(i.cmd).catch(() => {});
                      onToast("Command copied");
                    }
                  }}
                  className="flex items-center gap-1.5 rounded-md bg-red px-2.5 py-1.5 text-[11px] font-medium text-white transition-colors hover:bg-red-hover"
                >
                  {i.action === "add" && <Plus size={11} />}
                  {i.action === "add" ? "Add server" : i.action === "type" ? "Type into session" : "Copy command"}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </OverlayShell>
  );
}

function TemplatesOverlay({ onToast }: { onToast: (t: string) => void }) {
  const tpl = [
    ["Vite + React", "TypeScript", "npm create vite@latest {name} --template react-ts"],
    ["Vite + Vue", "TypeScript", "npm create vite@latest {name} --template vue-ts"],
    ["Vite + Svelte", "TypeScript", "npm create vite@latest {name} --template svelte-ts"],
    ["Next.js", "App Router · Tailwind", "npx create-next-app@latest {name} --ts --tailwind"],
  ];
  return (
    <OverlayShell
      label="Templates"
      title="Start a new project"
      desc="Scaffold a starter and open a Claude session in it."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {tpl.map(([name, sub, cmd]) => (
          <button
            key={name}
            onClick={() => onToast("The real app scaffolds this and opens a session inside")}
            className="rounded-xl border border-line bg-surface-1 p-4 text-left transition-colors hover:border-line-strong"
          >
            <p className="text-[14px] font-medium text-ink-emphasis">{name}</p>
            <p className="mt-0.5 text-[11px] text-ink-muted">{sub}</p>
            <p className="mt-2.5 truncate font-mono text-[10px] text-ink-disabled">{cmd}</p>
          </button>
        ))}
      </div>
      <p className="mt-4 text-[11.5px] text-ink-disabled">+ Clone my stack · save a custom scaffold command as a template</p>
    </OverlayShell>
  );
}

function CostOverlay() {
  const rows: [string, string, number, string][] = [
    ["daedalus", "$688.96", 100, "599.2M tok · 4 sess"],
    ["freefa", "$314.91", 46, "208.1M tok · 5 sess"],
    ["image_decay", "$46.38", 7, "16.6M tok · 3 sess"],
    ["vocalize", "$16.73", 3, "3.7M tok · 1 sess"],
    ["movierecc", "$2.18", 1, "3.7M tok · 2 sess"],
    ["hello-world", "$0.17", 0.5, "1.1M tok · 1 sess"],
  ];
  return (
    <OverlayShell
      label="Cost history"
      title="$1069.36"
      desc={
        <>
          across 7 projects · read from Claude&apos;s own transcripts. On a subscription this is
          what you <em className="not-italic text-ink-secondary">would</em> have paid in API terms.
        </>
      }
    >
      <div className="space-y-3">
        {rows.map(([name, cost, w, meta]) => (
          <div key={name} className="rounded-xl border border-line bg-surface-1 px-4 py-3">
            <div className="flex items-baseline justify-between">
              <span className="text-[13px] font-medium text-ink-emphasis">{name}</span>
              <span className="font-mono text-[12px] text-ink-secondary">{cost}</span>
            </div>
            <div className="mt-2 h-[3px] overflow-hidden rounded-full bg-surface-3">
              <div className="h-full rounded-full bg-red" style={{ width: `${w}%` }} />
            </div>
            <p className="mt-1.5 text-right font-mono text-[9.5px] text-ink-disabled">{meta}</p>
          </div>
        ))}
      </div>
    </OverlayShell>
  );
}

function SubagentsOverlay() {
  const [task, setTask] = useState("");
  const [mdl, setMdl] = useState("haiku");
  const [runs, setRuns] = useState<{ text: string; done: boolean }[]>([]);
  const spawn = () => {
    const text = task.trim() || "Write unit tests for src/lib/theme.ts and save them next to it";
    setTask("");
    setRuns((r) => [...r, { text, done: false }]);
    setTimeout(() => {
      setRuns((r) => r.map((x) => (x.text === text ? { ...x, done: true } : x)));
    }, 2300);
  };
  return (
    <OverlayShell
      label="Sub-agents"
      title="Headless tasks"
      desc={
        <>
          Fork a scoped, headless Claude run (tests, docs, refactor) in{" "}
          <span className="font-mono text-ink-secondary">my-app</span> without touching your main
          session&apos;s context. Default model is Haiku, cheap by design.
        </>
      }
    >
      <div className="rounded-xl border border-line bg-surface-1 p-4">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="e.g. Write unit tests for src/lib/theme.ts and save them next to it"
          className="w-full rounded-md border border-line bg-bg px-3 py-2.5 text-[12px] text-ink-emphasis outline-none placeholder:text-ink-disabled"
        />
        <div className="mt-3 flex items-center">
          <div className="flex overflow-hidden rounded-md border border-line">
            {["haiku", "sonnet", "opus"].map((m) => (
              <button
                key={m}
                onClick={() => setMdl(m)}
                className={`px-2.5 py-1.5 text-[11px] ${
                  mdl === m ? "bg-surface-3 text-ink-emphasis" : "text-ink-muted"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <button
            onClick={spawn}
            className="ml-auto flex items-center gap-1.5 rounded-md bg-red px-3.5 py-1.5 text-[11.5px] font-medium text-white transition-colors hover:bg-red-hover"
          >
            <Play size={11} />
            Spawn
          </button>
        </div>
      </div>
      {runs.length === 0 ? (
        <div className="mt-8 flex flex-col items-center gap-2 text-ink-disabled">
          <Bot size={20} />
          <p className="text-[12px]">No sub-agents run yet.</p>
        </div>
      ) : (
        <div className="mt-4 space-y-2">
          {runs.map((r, i) => (
            <div key={i} className="flex items-center gap-2.5 rounded-xl border border-line bg-surface-1 px-4 py-3">
              {r.done ? (
                <span className="text-[#5fb573]">✓</span>
              ) : (
                <Loader2 size={13} className="animate-spin text-red" />
              )}
              <span className="truncate text-[12px] text-ink-secondary">{r.text}</span>
              <span className="ml-auto shrink-0 font-mono text-[10px] text-ink-disabled">
                {r.done ? `${mdl} · exit 0 · 12.4s` : `${mdl} · running`}
              </span>
            </div>
          ))}
        </div>
      )}
    </OverlayShell>
  );
}

function VaultOverlay({ onToast }: { onToast: (t: string) => void }) {
  const [k, setK] = useState("");
  const [rows, setRows] = useState<string[]>([]);
  return (
    <OverlayShell
      label="Secrets vault"
      title="my-app"
      icon={<Lock size={18} className="text-ink-muted" />}
      desc={
        <>
          Stored AES-256-GCM encrypted outside the project, raw keys never sit in Claude&apos;s
          context. Write them into a git-ignored <span className="font-mono">.env</span> only when
          needed.
        </>
      }
    >
      <div className="flex gap-2 rounded-xl border border-line bg-surface-1 p-3">
        <input
          value={k}
          onChange={(e) => setK(e.target.value.toUpperCase().replace(/\s+/g, "_"))}
          placeholder="API_KEY"
          className="w-2/5 rounded-md border border-line bg-bg px-3 py-2 font-mono text-[11.5px] text-ink-emphasis outline-none placeholder:text-ink-disabled"
        />
        <input
          placeholder="value"
          type="password"
          className="min-w-0 flex-1 rounded-md border border-line bg-bg px-3 py-2 font-mono text-[11.5px] text-ink-emphasis outline-none placeholder:text-ink-disabled"
        />
        <button
          onClick={() => {
            if (!k.trim()) return;
            setRows((r) => [...r, k.trim()]);
            setK("");
          }}
          className="flex items-center gap-1 rounded-md bg-red px-3 py-2 text-[11.5px] font-medium text-white transition-colors hover:bg-red-hover"
        >
          <Plus size={11} />
          Add
        </button>
      </div>
      {rows.length === 0 ? (
        <p className="mt-8 text-center text-[12px] text-ink-disabled">
          No secrets stored for this project yet.
        </p>
      ) : (
        <div className="mt-4 space-y-2">
          {rows.map((r) => (
            <div key={r} className="flex items-center gap-3 rounded-xl border border-line bg-surface-1 px-4 py-3">
              <span className="font-mono text-[12px] text-ink-emphasis">{r}</span>
              <span className="font-mono text-[11px] text-ink-disabled">••••••••••••</span>
              <button
                onClick={() => onToast(".env written and git-ignored")}
                className="ml-auto rounded-md border border-line px-2 py-1 text-[10.5px] text-ink-muted hover:text-ink-emphasis"
              >
                Write .env
              </button>
              <button
                onClick={() => setRows((x) => x.filter((y) => y !== r))}
                className="text-ink-disabled hover:text-red"
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
        </div>
      )}
    </OverlayShell>
  );
}

function ThemeOverlay({ onToast }: { onToast: (t: string) => void }) {
  const accents = ["#e5484d", "#ff5c61", "#d9534f", "#e5763d", "#c23438", "#f5f5f5"];
  return (
    <OverlayShell
      label="Theme"
      title="Make it yours"
      desc="Pick or fine-tune the accent and background tone. The whole app follows the design tokens; optional film grain and sound."
    >
      <p className="mono-label !text-[9px]">Accent</p>
      <div className="mt-2 flex gap-2.5">
        {accents.map((a) => (
          <button
            key={a}
            onClick={() => onToast("Accent applies live in the real app")}
            className="h-9 w-9 rounded-full border border-line transition-transform hover:scale-110"
            style={{ background: a }}
            aria-label={`Accent ${a}`}
          />
        ))}
      </div>
      <p className="mono-label mt-6 !text-[9px]">Background</p>
      <div className="mt-2 flex gap-2.5">
        {["#0a0a0a", "#0d0d0f", "#101010", "#121212"].map((b) => (
          <button
            key={b}
            onClick={() => onToast("Background tone applies live in the real app")}
            className="h-9 w-14 rounded-lg border border-line-strong"
            style={{ background: b }}
            aria-label={`Background ${b}`}
          />
        ))}
      </div>
    </OverlayShell>
  );
}

function SettingsOverlay() {
  const [lean, setLean] = useState(true);
  const [reopen, setReopen] = useState(true);
  return (
    <OverlayShell label="Settings" title="Preferences">
      <div className="space-y-2.5">
        <SettingRow title="Claude Code CLI" sub="Installed · v2.1.202">
          <span className="text-[11px] text-ink-disabled">Manage</span>
        </SettingRow>
        <SettingRow title="Model provider" sub="Anthropic subscription · $0 API">
          <span className="rounded border border-line px-1.5 py-0.5 font-mono text-[9px] tracking-wider text-ink-muted">
            ANTHROPIC
          </span>
        </SettingRow>
        <SettingRow title="Lean context" sub="Keep Claude out of node_modules, dist, lockfiles…">
          <Toggle on={lean} onClick={() => setLean(!lean)} />
        </SettingRow>
        <SettingRow title="Reopen last project on launch" sub="Resumes its conversation, like VS Code">
          <Toggle on={reopen} onClick={() => setReopen(!reopen)} />
        </SettingRow>
        <SettingRow title="Daedalus skill" sub="Claude drives the app · bridge on 127.0.0.1:49512">
          <span className="text-[11px] text-ink-disabled">Installed ✓</span>
        </SettingRow>
      </div>
    </OverlayShell>
  );
}

function SettingRow({
  title,
  sub,
  children,
}: {
  title: string;
  sub: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-line bg-surface-1 px-4 py-3">
      <div className="min-w-0">
        <p className="text-[12.5px] text-ink-emphasis">{title}</p>
        <p className="mt-0.5 truncate text-[11px] text-ink-disabled">{sub}</p>
      </div>
      <div className="ml-auto shrink-0">{children}</div>
    </div>
  );
}

function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      className={`relative h-5 w-9 rounded-full transition-colors ${on ? "bg-red" : "bg-surface-3"}`}
    >
      <span
        className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${
          on ? "left-[18px]" : "left-0.5"
        }`}
      />
    </button>
  );
}
