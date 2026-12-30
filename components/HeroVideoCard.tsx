"use client";

import { useState } from "react";

export function HeroVideoCard() {
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <div className="relative mx-auto w-full">
      {/* Soft dark-red ambient glow behind the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 -z-10 rounded-[36px] bg-[radial-gradient(ellipse_at_50%_55%,rgba(153,27,27,0.38)_0%,rgba(127,29,29,0.16)_45%,transparent_75%)] blur-2xl"
      />

      {/* Thinner, subtler red corner brackets framing the card */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -left-2 z-20 h-6 w-6 rounded-tl-xl border-t border-l border-[#dc2626]/55 sm:-top-2.5 sm:-left-2.5 sm:h-8 sm:w-8"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -right-2 z-20 h-6 w-6 rounded-tr-xl border-t border-r border-[#dc2626]/55 sm:-top-2.5 sm:-right-2.5 sm:h-8 sm:w-8"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 -left-2 z-20 h-6 w-6 rounded-bl-xl border-b border-l border-[#dc2626]/55 sm:-bottom-2.5 sm:-left-2.5 sm:h-8 sm:w-8"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -bottom-2 z-20 h-6 w-6 rounded-br-xl border-r border-b border-[#dc2626]/55 sm:-right-2.5 sm:-bottom-2.5 sm:h-8 sm:w-8"
      />

      {/* Video card frame */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0c0a0a] shadow-[0_0_70px_-18px_rgba(153,27,27,0.42),0_20px_60px_-20px_rgba(0,0,0,0.8)] sm:aspect-[16/9] md:rounded-[24px]">
        {/* Gradient placeholder (visible whenever /hero.mp4 is missing or loading) */}
        <div
          aria-hidden={videoReady && !videoFailed}
          className={`absolute inset-0 transition-opacity duration-700 ${
            videoReady && !videoFailed ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_24%_20%,rgba(232,107,74,0.34)_0%,rgba(153,27,27,0.26)_36%,rgba(15,10,11,0.94)_72%,#090808_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_80%,rgba(185,28,28,0.24)_0%,transparent_50%)]" />
          <div className="hero-grid-overlay absolute inset-0 opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />

          {/* Subtle center mark on placeholder */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <div className="mb-3.5 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] backdrop-blur-sm sm:h-14 sm:w-14">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="ml-0.5 h-5 w-5 text-white/85"
                aria-hidden="true"
              >
                <path d="M8 5.14v14l11-7-11-7Z" />
              </svg>
            </div>
            <p className="font-mono text-[10px] tracking-[0.26em] text-white/55 uppercase sm:text-xs">
              NEXLEVR STUDIO
            </p>
          </div>
        </div>

        {/* Hero video from /public/hero.mp4 */}
        {!videoFailed && (
          <video
            src="/hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onLoadedData={() => setVideoReady(true)}
            onError={() => {
              setVideoFailed(true);
              setVideoReady(false);
            }}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              videoReady ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>
    </div>
  );
}
