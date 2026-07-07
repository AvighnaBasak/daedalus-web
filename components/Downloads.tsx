import { Reveal } from "./Reveal";

const RELEASE = "daedalus-v0.1.0";
const DATE = "July 6, 2026";
const BASE = "https://github.com/AvighnaBasak/Daedalus/releases/latest/download";

const FILES = [
  {
    file: "Daedalus_0.1.0_x64-setup.exe",
    kind: "Windows installer",
    size: "7.3 MB",
  },
];

export function Downloads() {
  return (
    <section id="download" className="mx-auto max-w-4xl px-6 pb-8 pt-28 sm:pt-36">
      <Reveal>
        <p className="mono-label mb-4">Download</p>
        <h2 className="text-balance text-[32px] font-medium leading-tight tracking-tight text-ink-emphasis sm:text-[44px]">
          Get the <em className="font-serif italic text-red">keys</em>
        </h2>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-muted">
          Grab the installer, open a project folder, and you are talking to
          Claude in under a minute. If the CLI is missing, Daedalus offers to
          install it for you.
        </p>
      </Reveal>

      {/* desktop table */}
      <Reveal className="mt-10 hidden sm:block">
        <div className="overflow-hidden rounded-2xl border border-line">
          <table className="w-full text-left text-[14px]">
            <thead>
              <tr className="border-b border-line bg-surface-1">
                <th className="px-5 py-3.5 font-mono text-[10px] font-normal uppercase tracking-widest text-ink-disabled">
                  File
                </th>
                <th className="px-5 py-3.5 font-mono text-[10px] font-normal uppercase tracking-widest text-ink-disabled">
                  Release
                </th>
                <th className="px-5 py-3.5 font-mono text-[10px] font-normal uppercase tracking-widest text-ink-disabled">
                  Date
                </th>
                <th className="px-5 py-3.5" />
              </tr>
            </thead>
            <tbody>
              {FILES.map((f, i) => (
                <tr key={f.file} className={i > 0 ? "border-t border-line" : ""}>
                  <td className="px-5 py-4">
                    <span className="block font-mono text-[13px] text-ink-emphasis">
                      {f.file}
                    </span>
                    <span className="mt-0.5 block text-[12px] text-ink-disabled">
                      {f.kind} · {f.size}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-mono text-[12px] text-ink-muted">{RELEASE}</td>
                  <td className="px-5 py-4 text-[13px] text-ink-muted">{DATE}</td>
                  <td className="px-5 py-4 text-right">
                    <a
                      href={`${BASE}/${f.file}`}
                      className="inline-flex items-center gap-2 rounded-full bg-red px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-red-hover"
                    >
                      <DownloadIcon />
                      Download
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      {/* mobile cards instead of a squashed table */}
      <div className="mt-10 flex flex-col gap-3 sm:hidden">
        {FILES.map((f) => (
          <Reveal key={f.file}>
            <div className="rounded-2xl border border-line p-4">
              <p className="break-all font-mono text-[12.5px] text-ink-emphasis">{f.file}</p>
              <p className="mt-1 text-[12px] text-ink-disabled">
                {f.kind} · {f.size}
              </p>
              <p className="mt-1 font-mono text-[11px] text-ink-muted">
                {RELEASE} · {DATE}
              </p>
              <a
                href={`${BASE}/${f.file}`}
                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-red px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-red-hover"
              >
                <DownloadIcon />
                Download
              </a>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className="mt-5 text-[12.5px] leading-relaxed text-ink-disabled">
          The installers are not code signed yet, so Windows SmartScreen may
          ask you to confirm. Click &ldquo;More info&rdquo;, then &ldquo;Run
          anyway&rdquo;. Prefer to see every release?{" "}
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
