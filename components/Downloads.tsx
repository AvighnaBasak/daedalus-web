import type { ComponentType } from "react";
import { Reveal } from "./Reveal";
import { WindowsIcon, LinuxIcon } from "./OsIcons";

interface Build {
  file: string;
  kind: string;
  version: string;
  date: string;
  size?: string;
  url: string;
  recommended?: boolean;
}

interface Platform {
  id: string;
  label: string;
  meta: string;
  Icon: ComponentType<{ size?: number }>;
  files: Build[];
}

const WINDOWS: Platform = {
  id: "windows",
  label: "Windows",
  meta: "Windows 10 & 11 · 64-bit",
  Icon: WindowsIcon,
  files: [
    {
      file: "Daedalus_0.1.1_x64-setup.exe",
      kind: "Installer (.exe)",
      version: "v0.1.1",
      date: "Aug 3, 2026",
      size: "7.3 MB",
      url: "https://github.com/AvighnaBasak/Daedalus/releases/download/daedalus_new/Daedalus_0.1.1_x64-setup.exe",
      recommended: true,
    },
    {
      file: "Daedalus_0.1.0_x64-setup.exe",
      kind: "Installer (.exe)",
      version: "v0.1.0",
      date: "Jul 6, 2026",
      size: "7.3 MB",
      url: "https://github.com/AvighnaBasak/Daedalus/releases/latest/download/Daedalus_0.1.0_x64-setup.exe",
    },
  ],
};

const LINUX: Platform = {
  id: "linux",
  label: "Linux",
  meta: "64-bit · x86_64",
  Icon: LinuxIcon,
  files: [
    {
      file: "Daedalus_0.1.1_amd64.AppImage",
      kind: "Portable · runs on any distro",
      version: "v0.1.1",
      date: "Aug 3, 2026",
      url: "https://github.com/AvighnaBasak/Daedalus/releases/download/daedalus_linux/Daedalus_0.1.1_amd64.AppImage",
      recommended: true,
    },
    {
      file: "Daedalus_0.1.1_amd64.deb",
      kind: "Debian · Ubuntu · Mint · Pop!_OS",
      version: "v0.1.1",
      date: "Aug 3, 2026",
      url: "https://github.com/AvighnaBasak/Daedalus/releases/download/daedalus_linux/Daedalus_0.1.1_amd64.deb",
    },
    {
      file: "Daedalus-0.1.1-1.x86_64.rpm",
      kind: "Fedora · openSUSE · RHEL",
      version: "v0.1.1",
      date: "Aug 3, 2026",
      url: "https://github.com/AvighnaBasak/Daedalus/releases/download/daedalus_linux/Daedalus-0.1.1-1.x86_64.rpm",
    },
  ],
};

const PLATFORMS = [WINDOWS, LINUX];

export function Downloads() {
  return (
    <section id="download" className="mx-auto max-w-4xl px-6 pb-8 pt-28 sm:pt-36">
      <Reveal>
        <p className="mono-label mb-4">Download</p>
        <h2 className="text-balance text-[32px] font-medium leading-tight tracking-tight text-ink-emphasis sm:text-[44px]">
          Get the <em className="font-serif italic text-red">keys</em>
        </h2>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-muted">
          Grab the build for your system, open a project folder, and you are
          talking to Claude in under a minute. If the CLI is missing, Daedalus
          offers to install it for you.
        </p>
      </Reveal>

      {PLATFORMS.map((p) => (
        <div key={p.id} className="mt-12">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface-1 text-ink-emphasis">
                <p.Icon size={17} />
              </span>
              <div>
                <h3 className="text-[17px] font-medium tracking-tight text-ink-emphasis">
                  {p.label}
                </h3>
                <p className="text-[12px] text-ink-disabled">{p.meta}</p>
              </div>
            </div>
          </Reveal>

          {/* desktop table */}
          <Reveal className="mt-5 hidden sm:block">
            <div className="overflow-hidden rounded-2xl border border-line">
              <table className="w-full text-left text-[14px]">
                <thead>
                  <tr className="border-b border-line bg-surface-1">
                    <Th>File</Th>
                    <Th>Version</Th>
                    <Th>Date</Th>
                    <th className="px-5 py-3.5" />
                  </tr>
                </thead>
                <tbody>
                  {p.files.map((f, i) => (
                    <tr key={f.file} className={i > 0 ? "border-t border-line" : ""}>
                      <td className="px-5 py-4">
                        <span className="flex items-center gap-2">
                          <span className="font-mono text-[13px] text-ink-emphasis">{f.file}</span>
                          {f.recommended && <RecTag />}
                        </span>
                        <span className="mt-0.5 block text-[12px] text-ink-disabled">
                          {f.kind}
                          {f.size ? ` · ${f.size}` : ""}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-mono text-[12px] text-ink-muted">{f.version}</td>
                      <td className="px-5 py-4 text-[13px] text-ink-muted">{f.date}</td>
                      <td className="px-5 py-4 text-right">
                        <DownloadLink href={f.url} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          {/* mobile cards instead of a squashed table */}
          <div className="mt-5 flex flex-col gap-3 sm:hidden">
            {p.files.map((f) => (
              <Reveal key={f.file}>
                <div className="rounded-2xl border border-line p-4">
                  <div className="flex items-center gap-2">
                    <p className="break-all font-mono text-[12.5px] text-ink-emphasis">{f.file}</p>
                    {f.recommended && <RecTag />}
                  </div>
                  <p className="mt-1 text-[12px] text-ink-disabled">
                    {f.kind}
                    {f.size ? ` · ${f.size}` : ""}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-ink-muted">
                    {f.version} · {f.date}
                  </p>
                  <a
                    href={f.url}
                    className="mt-3 flex items-center justify-center gap-2 rounded-full bg-red px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-red-hover"
                  >
                    <DownloadIcon />
                    Download
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      ))}

      <Reveal>
        <p className="mt-8 text-[12.5px] leading-relaxed text-ink-disabled">
          On Windows the installers are not code signed yet, so SmartScreen may
          ask you to confirm — click &ldquo;More info&rdquo;, then &ldquo;Run
          anyway&rdquo;. On Linux, the AppImage is the simplest option: download
          it, make it executable (<span className="font-mono">chmod +x</span> or
          right-click &rarr; Properties &rarr; Allow executing), then run it.
          Prefer to see every release?{" "}
          <a
            href="https://github.com/AvighnaBasak/Daedalus/releases"
            target="_blank"
            rel="noreferrer"
            className="text-ink-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink-emphasis"
          >
            Browse them on GitHub
          </a>
          .
        </p>
      </Reveal>
    </section>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="px-5 py-3.5 font-mono text-[10px] font-normal uppercase tracking-widest text-ink-disabled">
      {children}
    </th>
  );
}

function RecTag() {
  return (
    <span className="rounded-full border border-[color-mix(in_srgb,var(--red)_45%,transparent)] px-2 py-0.5 text-[9px] font-medium uppercase tracking-wide text-red">
      Recommended
    </span>
  );
}

function DownloadLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-full bg-red px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-red-hover"
    >
      <DownloadIcon />
      Download
    </a>
  );
}

function DownloadIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 3v12m0 0 5-5m-5 5-5-5" />
      <path d="M4 19h16" />
    </svg>
  );
}
