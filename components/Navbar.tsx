"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "Nexus", href: "#nexus", active: true },
  { label: "Proof", href: "#proof", active: false },
  { label: "Blast", href: "#blast", active: false },
  { label: "Tasks", href: "#tasks", active: false },
  { label: "Internship", href: "#internship", active: false },
];

export function Navbar() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    const root = document.documentElement;
    root.setAttribute("data-theme", next);
    root.classList.toggle("dark", next === "dark");
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 w-full transition-all duration-300">
      <div
        className={`pointer-events-auto mx-auto transition-all duration-300 ${
          scrolled
            ? "mt-3 w-[calc(100%-1.5rem)] max-w-7xl rounded-full border border-border-strong bg-[var(--nav-pill-bg)] px-2 py-1.5 shadow-[0_10px_36px_-10px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:mt-4 sm:w-[calc(100%-2.5rem)] sm:px-2.5 sm:py-2"
            : "w-full max-w-7xl border border-transparent bg-transparent px-4 py-3 sm:px-6 sm:py-4 lg:px-10"
        }`}
      >
        <div className="grid h-11 grid-cols-[1fr_auto_1fr] items-center gap-3 lg:flex lg:h-12 lg:justify-between lg:gap-4">
          {/* Below lg (1024px): left red anchor icon button with thin red ring */}
          <div className="flex items-center justify-start lg:hidden">
            <a
              href="#what-we-do-heading"
              aria-label="Jump to What We Do"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#dc2626]/45 bg-[#dc2626]/[0.06] text-[#dc2626] transition-colors hover:border-[#dc2626]/70 hover:bg-[#dc2626]/[0.14]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-[18px] w-[18px]"
                aria-hidden="true"
              >
                <circle cx="12" cy="5" r="2.75" />
                <line x1="12" x2="12" y1="21.5" y2="7.75" />
                <path d="M5.5 12.5H3a9 9 0 0 0 18 0h-2.5" />
              </svg>
            </a>
          </div>

          {/* Two-line slanted brush logo (centered below lg, left at lg+) */}
          <Link
            href="/"
            aria-label="NEXLEVR Home"
            className="inline-flex shrink-0 -skew-x-10 -rotate-3 flex-col items-center justify-center justify-self-center font-[family-name:var(--font-permanent-marker)] leading-[0.82] tracking-[0.03em] text-foreground uppercase transition-opacity hover:opacity-80 lg:items-start lg:justify-self-auto"
          >
            <span className="text-[16px] sm:text-[18px]">NEX</span>
            <span className="pl-2.5 text-[16px] sm:text-[18px]">LEVR</span>
          </Link>

          {/* Desktop navigation inside a rounded pill (lg+ only: 1024px+) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex lg:items-center lg:gap-1 lg:rounded-full lg:border lg:border-border lg:bg-surface/85 lg:p-1 lg:backdrop-blur-md"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={
                  item.active
                    ? "rounded-full bg-white px-4 py-1.5 text-sm font-medium text-[#0a0a0a] shadow-sm transition-colors"
                    : "rounded-full px-4 py-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex shrink-0 items-center justify-end gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
              title={
                theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/80 text-foreground transition-colors hover:border-border-strong hover:bg-surface-hover"
            >
              {theme === "dark" ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[18px] w-[18px]"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2" />
                  <path d="M12 20v2" />
                  <path d="m4.93 4.93 1.41 1.41" />
                  <path d="m17.66 17.66 1.41 1.41" />
                  <path d="M2 12h2" />
                  <path d="M20 12h2" />
                  <path d="m6.34 17.66-1.41 1.41" />
                  <path d="m19.07 4.93-1.41 1.41" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[18px] w-[18px]"
                  aria-hidden="true"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            <Link
              href="#call"
              className="hidden items-center justify-center gap-2 rounded-full border border-border bg-white py-1.5 pr-1.5 pl-4 text-sm font-medium text-[#0a0a0a] transition-all hover:opacity-90 lg:inline-flex"
            >
              <span>Call</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-black text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
