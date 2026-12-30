# Nexlevr Hero

A practice recreation of the Nexlevr (`nexlevr.janeeshp.com`) hero and "What we do" sections, built for **Nexlevr Internship — Beginner Quest 1**.

**Live Demo:** https://nexlevr-hero.vercel.app

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- React 19 & TypeScript
- Tailwind CSS v4
- Fonts: Satoshi (Fontshare), Instrument Serif, Permanent Marker, and Geist Mono (`next/font/google`)

## Features

- **Responsive Navbar** — Fixed top bar that transitions into a floating rounded pill with side margins, border, and blur when scrolled.
  - At `1024px+` (`lg`): stacked slanted brush `NEX / LEVR` logo, rounded pill menu (`Nexus` highlighted in white), theme toggle, and `Call` button with arrow inside a black circle.
  - Below `1024px`: red anchor icon button with a thin red ring on the left, centered logo, and theme toggle on the right.
- **Dark / Light Theme Toggle** — Defaults to dark theme and switches cleanly via CSS variables and `data-theme`.
- **Full-Viewport Hero (`100svh`)** — Vertically centered rounded video card framed with thin red corner brackets and a soft dark-red ambient glow, with bottom metadata labels (`PRODUCTS · BRANDS · LEARNING` / `REMOTE-FIRST · WORLDWIDE`) hidden on phones.
- **Poster-First Video Playback** — Loads `/hero.mp4` with `preload="auto"` and an extracted first-frame `/hero-poster.jpg` so there is no blank or placeholder flash. A gradient placeholder appears only if the video fails to load.
- **"What We Do" Section** — Always-two-line heading (`We turn AI into` / `business advantage.`) with a peach-to-red italic serif gradient, desktop-only left mono subtitle, and a scroll-reveal paragraph whose words brighten progressively on scroll (`efficiency,`, `growth,`, and `ahead.` in red accent).

## Notes & Credits

- Built with the help of an AI assistant.
- The hero video is stock footage from [Pexels](https://www.pexels.com/), compressed to H.264 720p for faster web playback (`public/hero.mp4` + `public/hero-poster.jpg`).
- Only the hero and "What we do" sections are implemented (no marquee or interactive assistant widget; nav and Call links are placeholders).

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
