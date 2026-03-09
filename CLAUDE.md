# CLAUDE.md — Personal Website

## Project Overview
Personal portfolio site for Prateik Mahendra — Data Engineer at Meta.
Built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.

## Tech Stack
- **Framework**: Next.js 16 (App Router, `src/` directory)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 via `@tailwindcss/postcss`
- **Fonts**: DM Serif Display (headings) + DM Mono (body/mono) via Google Fonts
- **Package manager**: npm (use `npm` for all commands)

## Commands
```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Project Structure
```
src/
  app/
    page.tsx          # Home / About page
    layout.tsx        # Root layout with Header + max-w-[640px] container
    globals.css       # CSS variables, Tailwind import, page-enter animation
    work/page.tsx     # Work history (JobCard components)
    contact/page.tsx  # Contact links
  components/
    Header.tsx        # Site nav
public/               # Static assets
```

## Design System
All pages use inline styles referencing these CSS variables (defined in `globals.css`):

| Variable      | Value     | Usage                        |
|---------------|-----------|------------------------------|
| `--background`| `#f5f3ef` | Warm off-white body/bg       |
| `--foreground`| `#1a1816` | Primary text                 |
| `--muted`     | `#7a7670` | Labels, secondary text       |
| `--accent`    | `#c0392b` | Red accent, stats, dividers  |

**Fonts:**
- Headings: `fontFamily: "'DM Serif Display', serif"`
- Mono/labels: `fontFamily: "'DM Mono', monospace"`

**Page entrance animation:** All page root divs use `className="page-enter pt-4"` which triggers `fadeSlideUp` (0.4s ease).

## Conventions
- All pages are `"use client"` components
- Data is defined as typed arrays/objects at the top of each page file
- No external state management — local `useState` only where needed (e.g., hover state)
- Max content width is `max-w-[640px]` set in the root layout — do not add width constraints in individual pages
- Use inline `style` props for color/font (not Tailwind utilities) to stay consistent with existing patterns
- Avoid adding new dependencies unless necessary

## Cloudflare Pages Deployment
This site is deployed via **Cloudflare Pages** using the `@cloudflare/next-on-pages` adapter.
See README.md for full deployment steps.
