import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./links.module.css";

export const metadata: Metadata = {
  title: "Links — NEXLEVR",
  description:
    "Official links for Nexlevr: website, WhatsApp channel, Instagram, LinkedIn, and GitHub.",
};

type BioLink = {
  label: string;
  description: string;
  href: string;
  icon: ReactNode;
  featured?: boolean;
};

const LINKS: BioLink[] = [
  {
    label: "Website",
    description: "nexlevr.janeeshp.com",
    href: "https://nexlevr.janeeshp.com",
    featured: true,
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9.5" />
        <path d="M2.5 12h19" />
        <path d="M12 2.5a14.5 14.5 0 0 1 0 19" />
        <path d="M12 2.5a14.5 14.5 0 0 0 0 19" />
      </svg>
    ),
  },
  {
    label: "WhatsApp Channel",
    description: "Follow for updates",
    href: "https://whatsapp.com/channel/0029VagpP7n6RGJARH1bEJ2Z",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M3.5 20.5l1.3-3.9A8.5 8.5 0 1 1 8 19.6l-4.5.9Z" />
        <path d="M9.2 9.3c.2 1.9 1.8 3.8 3.9 4.6l1-1 1.6.8-.3 1.3c-3.4 0-6.5-3.1-6.5-6.5l1.3-.3.8 1.6-1 1" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    description: "@nexlevr",
    href: "https://www.instagram.com/nexlevr/",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.25 6.75v.01" strokeWidth="2.4" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    description: "Connect with Nexlevr",
    href: "https://www.linkedin.com/company/103313540/",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <path d="M8 11v5" />
        <path d="M8 8v.01" />
        <path d="M12 16v-5" />
        <path d="M12 13a2 2 0 0 1 4 0v3" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    description: "github.com/Nexlevr",
    href: "https://github.com/Nexlevr",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    ),
  },
];

export default function LinksPage() {
  return (
    <div className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-x-clip px-4 py-12 text-foreground sm:px-6 sm:py-16">
      <main className="flex w-full max-w-md flex-col items-center">
        {/* Top brand block: logo + one short line */}
        <header
          className={`${styles.fadeItem} mb-9 flex w-full flex-col items-center text-center sm:mb-10`}
          style={{ animationDelay: "0ms" }}
        >
          <Link
            href="/"
            aria-label="NEXLEVR Home"
            className="inline-flex shrink-0 -skew-x-10 -rotate-3 flex-col items-center justify-center rounded-md font-[family-name:var(--font-permanent-marker)] leading-[0.82] tracking-[0.03em] text-foreground uppercase transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-red focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-reduce:transition-none"
          >
            <span className="text-[28px] sm:text-[32px]">NEX</span>
            <span className="pl-3.5 text-[28px] sm:text-[32px]">LEVR</span>
          </Link>

          <h1 className="mt-6 text-[17px] leading-snug font-bold tracking-[-0.02em] text-foreground sm:text-lg">
            We turn AI into{" "}
            <span className="gradient-text-accent font-serif font-normal italic">
              business advantage.
            </span>
          </h1>
        </header>

        {/* Link buttons */}
        <nav aria-label="Nexlevr official links" className="w-full">
          <ul className="flex w-full flex-col gap-3.5 sm:gap-4">
            {LINKS.map((link, index) => (
              <li
                key={link.label}
                className={`${styles.fadeItem} w-full`}
                style={{ animationDelay: `${80 + index * 65}ms` }}
              >
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative flex min-h-[70px] w-full items-center gap-3.5 overflow-hidden rounded-2xl border px-4 py-3.5 transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-red focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 sm:gap-4 sm:px-5 sm:py-4 ${
                    link.featured
                      ? "border-accent-red/50 bg-accent-red/[0.08] shadow-[0_8px_24px_-16px_rgba(220,38,38,0.5)] hover:border-accent-red hover:bg-accent-red/[0.14] hover:shadow-[0_0_28px_-6px_rgba(220,38,38,0.5),0_14px_30px_-14px_rgba(220,38,38,0.45)]"
                      : "border-border bg-surface/90 hover:border-accent-red/65 hover:bg-surface-hover hover:shadow-[0_0_24px_-8px_rgba(220,38,38,0.4),0_12px_26px_-14px_rgba(0,0,0,0.8)]"
                  }`}
                >
                  {/* Soft top edge highlight on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-accent-red/60 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:transition-none"
                  />

                  {/* Rounded icon box */}
                  <span
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
                      link.featured
                        ? "border-accent-red bg-accent-red text-white shadow-[0_4px_14px_-4px_rgba(220,38,38,0.65)]"
                        : "border-border-strong/70 bg-[#1a1616] text-accent-red shadow-inner group-hover:border-accent-red group-hover:bg-accent-red group-hover:text-white group-hover:shadow-[0_4px_14px_-4px_rgba(220,38,38,0.6)]"
                    }`}
                  >
                    {link.icon}
                  </span>

                  {/* Label + subtitle */}
                  <span className="flex min-w-0 flex-1 flex-col text-left">
                    <span className="truncate text-[15px] font-bold tracking-[-0.015em] text-foreground sm:text-base">
                      {link.label}
                    </span>
                    <span className="truncate text-xs font-medium text-muted transition-colors duration-200 group-hover:text-foreground/75 motion-reduce:transition-none sm:text-[13px]">
                      {link.description}
                    </span>
                  </span>

                  {/* Trailing arrow */}
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-transparent text-muted transition-all duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-accent-red/30 group-hover:bg-accent-red/10 group-hover:text-accent-red motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="M7 17 17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </span>

                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <footer
          className={`${styles.fadeItem} mt-10 text-center font-mono text-[10px] tracking-[0.22em] text-subtle uppercase`}
          style={{ animationDelay: "430ms" }}
        >
          Remote-first &middot; Worldwide
        </footer>
      </main>
    </div>
  );
}
