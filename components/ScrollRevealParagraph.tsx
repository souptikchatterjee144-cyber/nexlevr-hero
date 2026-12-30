"use client";

import { useEffect, useRef, useState } from "react";

interface WordItem {
  text: string;
  accent?: boolean;
}

const WORDS: WordItem[] = [
  { text: "We" },
  { text: "build" },
  { text: "intelligent" },
  { text: "products," },
  { text: "automate" },
  { text: "complex" },
  { text: "operations," },
  { text: "and" },
  { text: "engineer" },
  { text: "AI-powered" },
  { text: "systems" },
  { text: "that" },
  { text: "help" },
  { text: "ambitious" },
  { text: "businesses" },
  { text: "unlock" },
  { text: "efficiency,", accent: true },
  { text: "accelerate" },
  { text: "growth,", accent: true },
  { text: "and" },
  { text: "stay" },
  { text: "ahead.", accent: true },
];

export function ScrollRevealParagraph() {
  const containerRef = useRef<HTMLParagraphElement>(null);
  // Start with the opening words gently illuminated like the original recording
  const [progress, setProgress] = useState(0.28);

  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;

      // Scroll-linked reveal: begins illuminated around opening words,
      // and reaches 100% by the time the bottom of the paragraph approaches
      // the upper-middle of the viewport.
      const startY = viewportH * 0.98;
      const endY = viewportH * 0.38;
      const raw = (startY - rect.top) / Math.max(1, startY - endY + rect.height * 0.55);

      const clamped = Math.max(0.22, Math.min(1, raw));
      setProgress(clamped);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updateProgress();
      });
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const total = WORDS.length;

  return (
    <p
      ref={containerRef}
      className="text-[1.375rem] leading-[1.34] font-medium tracking-[-0.02em] sm:text-[1.65rem] md:col-span-8 md:text-[1.85rem] lg:text-[2.1rem]"
    >
      {WORDS.map((word, index) => {
        const wordStart = index / total;
        const wordEnd = (index + 1.6) / total;
        const local = Math.max(
          0,
          Math.min(1, (progress - wordStart) / (wordEnd - wordStart))
        );
        const opacity = 0.2 + local * 0.8;

        return (
          <span
            key={`${word.text}-${index}`}
            style={{ opacity }}
            className={`transition-opacity duration-150 ease-out ${
              word.accent ? "text-[#e53e3e]" : "text-foreground"
            }`}
          >
            {word.text}
            {index < total - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
}
