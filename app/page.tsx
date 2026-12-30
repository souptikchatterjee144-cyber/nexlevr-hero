import { Navbar } from "@/components/Navbar";
import { HeroVideoCard } from "@/components/HeroVideoCard";
import { ScrollRevealParagraph } from "@/components/ScrollRevealParagraph";

export default function Home() {
  return (
    <div className="min-h-screen w-full text-foreground">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-5 pb-[28vh] sm:px-6 lg:px-10">
        {/* First screen: fills 100svh with video card centered and labels at the bottom */}
        <section
          aria-label="Hero showcase"
          className="flex min-h-[100svh] w-full flex-col justify-between pt-24 pb-6 sm:pt-24 sm:pb-7 lg:pt-24 lg:pb-8"
        >
          {/* Vertically centered video card */}
          <div className="flex flex-1 items-center justify-center py-4 sm:py-6">
            <div className="w-full max-w-[min(100%,calc((100svh-12rem)*16/9))]">
              <HeroVideoCard />
            </div>
          </div>

          {/* Small labels anchored at the bottom of the first screen — hidden on phones */}
          <div className="hidden items-center justify-between gap-4 font-mono text-[11px] tracking-[0.22em] text-subtle uppercase md:flex lg:text-xs">
            <p>PRODUCTS &middot; BRANDS &middot; LEARNING</p>
            <p>REMOTE-FIRST &middot; WORLDWIDE</p>
          </div>
        </section>

        {/* Subtle divider */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-border"
        />

        {/* What We Do section */}
        <section
          aria-labelledby="what-we-do-heading"
          className="mt-10 w-full sm:mt-14 md:mt-16 lg:mt-20"
        >
          <p className="mb-4 inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.26em] text-muted uppercase sm:mb-5 sm:text-xs">
            <span
              aria-hidden="true"
              className="h-px w-7 bg-border-strong"
            />
            <span>WHAT WE DO</span>
          </p>

          <h1
            id="what-we-do-heading"
            className="text-[clamp(2.25rem,6.5vw,4.75rem)] leading-[1.04] font-bold tracking-[-0.03em] text-foreground"
          >
            <span className="block">We turn AI into</span>
            <span className="gradient-text-accent block pr-1 font-serif font-normal italic tracking-[-0.01em]">
              business advantage.
            </span>
          </h1>

          <div className="mt-8 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-12 md:items-start md:gap-8">
            {/* Hidden on phones */}
            <p className="hidden font-mono text-[11px] leading-relaxed tracking-[0.2em] text-subtle uppercase md:col-span-4 md:block md:pt-2 lg:text-xs">
              STRATEGY, DESIGN AND ENGINEERING UNDER ONE ROOF.
            </p>

            <ScrollRevealParagraph />
          </div>
        </section>
      </main>
    </div>
  );
}
