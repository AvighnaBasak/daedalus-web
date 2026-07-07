<div align="center">

# daedalus-web

The landing page for **[Daedalus](https://github.com/AvighnaBasak/Daedalus)**, a super-house for Claude Code.

One page: hero, an interactive in-browser replica of the app, the full feature tour, real screenshots, and downloads.

</div>

## Stack

- Next.js 16 (App Router, Turbopack) · React 19 · TypeScript
- Tailwind CSS v4
- lucide-react icons (the same set the app uses)
- Fonts: Geist, Geist Mono, Instrument Serif

Fully static, no server code, no external assets. Deploys to Vercel as-is.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Structure

| Path | What |
|---|---|
| `app/` | layout, page, global styles and design tokens |
| `components/Simulation.tsx` | the interactive replica of the Daedalus cockpit |
| `components/` | header, hero, features, showcase, downloads, footer |
| `public/shots/` | real app screenshots used in the showcase |
| `screenshots/` | original captures the replica was built from |

## License

AGPL-3.0, same as Daedalus.
