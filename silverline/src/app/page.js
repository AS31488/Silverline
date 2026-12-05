import Link from 'next/link';
import { ArrowRight, Disc3, Sparkles } from 'lucide-react';
import { TRACK_MENU_CURATIONS, CELLAR_RELEASES } from '@/data/catalog';
import HeroMedia from '@/components/HeroMedia';

const ACCOLADES = [
  { org: 'MICHELIN GUIDE', detail: 'One Star • New York' },
  { org: 'WINE SPECTATOR', detail: 'Best of Award of Excellence' },
  { org: 'JAMES BEARD FOUNDATION', detail: 'Outstanding Hospitality Semifinalist' },
  { org: 'THE NEW YORK TIMES', detail: 'Three Stars • Critic’s Pick' },
];

export default function HomePage() {
  const firstPress = TRACK_MENU_CURATIONS.filter((d) => d.course === 'First Press');
  const mainTracks = TRACK_MENU_CURATIONS.filter((d) => d.course === 'Main Tracks');
  const encores = TRACK_MENU_CURATIONS.filter((d) => d.course === 'Encore');

  return (
    <div className="bg-[#070708] text-zinc-100">
      {/* 1. FULL-BLEED CINEMATIC HERO */}
      <section className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden border-b border-white/10">
        <HeroMedia />

        {/* Top Spacer for Fixed Header */}
        <div className="h-28" />

        {/* Center Monumental Typography */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-8 my-auto py-12">
          <p className="text-[10px] md:text-[11px] uppercase tracking-[0.42em] text-zinc-400">
            42°11&apos;41&quot;N 74°08&apos;02&quot;W &nbsp;•&nbsp; Tannersville, Catskill Mountains &nbsp;•&nbsp; Elevation 1,420 Ft
          </p>

          <h1 className="font-serif-editorial text-5xl sm:text-7xl md:text-8xl font-light tracking-[0.03em] text-white leading-[1.02]">
            High-Altitude Vintages.
            <span className="block italic text-zinc-400 font-light mt-2">
              Analog Dining.
            </span>
          </h1>

          <p className="text-sm md:text-base text-zinc-300/90 max-w-xl mx-auto font-light leading-relaxed tracking-wide">
            An intimate estate winery and listening dining room where Catskills cool-climate harvests meet five-course plates scored to the defining 2000s–2010s Adult Contemporary records.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/reservations"
              className="w-full sm:w-auto px-10 py-4 bg-zinc-100 hover:bg-white text-zinc-950 text-[11px] font-medium uppercase tracking-[0.28em] transition-all"
            >
              Reserve an Evening
            </Link>
            <Link
              href="/menu"
              className="w-full sm:w-auto px-10 py-4 border border-white/25 hover:border-white text-zinc-100 text-[11px] uppercase tracking-[0.28em] transition-all"
            >
              Explore Tasting Menu
            </Link>
          </div>
        </div>

        {/* Bottom Turntable Status Bar */}
        <div className="relative z-10 border-t border-white/10 bg-black/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.26em] text-zinc-400">
            <div className="flex items-center gap-3">
              <Disc3
                className="w-4 h-4 text-zinc-200 animate-spin"
                style={{ animationDuration: '9s' }}
              />
              <span>
                Tonight on McIntosh Reference Audio:{' '}
                <strong className="text-zinc-100 font-normal">
                  Norah Jones — Come Away With Me (2002, 180g Pressing)
                </strong>
              </span>
            </div>
            <span className="hidden md:inline text-zinc-500">
              Winter Harvest Tasting • Five Courses $145 • Wine Pairing $95
            </span>
          </div>
        </div>
      </section>

      {/* 2. PRESS & ACCOLADES BAR */}
      <section className="border-b border-white/10 bg-[#0b0b0d]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {ACCOLADES.map((item) => (
            <div key={item.org} className="text-center space-y-1.5">
              <p className="font-serif-editorial text-sm md:text-base tracking-[0.22em] text-zinc-200">
                {item.org}
              </p>
              <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. EDITORIAL PHILOSOPHY SPREAD */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-28 md:py-36 border-b border-white/10">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          <div className="lg:col-span-6 space-y-8">
            <span className="text-[10px] uppercase tracking-[0.35em] text-zinc-500 block">
              I. The Estate Philosophy
            </span>
            <h2 className="font-serif-editorial text-4xl md:text-6xl font-light text-white leading-[1.1]">
              Crafted for the Pace of a Full Album Side.
            </h2>
            <div className="space-y-5 text-sm md:text-base text-zinc-400 font-light leading-relaxed">
              <p>
                Perched on fractured Devonian shale above Tannersville, Silverline was built for guests who remember lining up for Tuesday record releases and believe dinner should unfold with the same unhurried permanence.
              </p>
              <p>
                Every vintage is fermented natively from our high-elevation Riesling, Pinot Noir, and Cabernet Franc blocks. In the kitchen, Chef Julian Mercer translates the emotional texture of 2000s–2010s Adult Contemporary ballads into hyper-seasonal Catskills tasting courses—verified live with our Spoonacular nutritional and sommelier archive.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10">
              <div>
                <p className="font-serif-editorial text-3xl text-white">1,420&apos;</p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 mt-1">
                  Vineyard Elevation
                </p>
              </div>
              <div>
                <p className="font-serif-editorial text-3xl text-white">38</p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 mt-1">
                  Nightly Covers
                </p>
              </div>
              <div>
                <p className="font-serif-editorial text-3xl text-white">180g</p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 mt-1">
                  All-Analog Audio
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-5">
            <div className="space-y-5 pt-10">
              <div className="group aspect-[3/4] overflow-hidden border border-white/10 bg-zinc-900">
                <img
                  src="https://img.spoonacular.com/recipes/641893-556x370.jpg"
                  alt="Diver Scallop Crudo"
                  className="w-full h-full object-cover monochrome-media"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                Act I — “Clocks” Scallop Crudo
              </p>
            </div>
            <div className="space-y-5">
              <div className="group aspect-[3/4] overflow-hidden border border-white/10 bg-zinc-900">
                <img
                  src="https://img.spoonacular.com/recipes/635675-556x370.jpg"
                  alt="Cabernet Braised Short Rib"
                  className="w-full h-full object-cover monochrome-media"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                Act II — “If I Ain&apos;t Got You” Short Rib
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRINTED MICHELIN-STYLE TASTING LEDGER */}
      <section className="max-w-5xl mx-auto px-6 md:px-10 py-28 md:py-36">
        <div className="text-center space-y-4 mb-20">
          <span className="text-[10px] uppercase tracking-[0.38em] text-zinc-500">
            II. Winter Harvest Tracklist
          </span>
          <h2 className="font-serif-editorial text-4xl md:text-6xl font-light text-white">
            The Evening Tasting Menu
          </h2>
          <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">
            À La Carte Available in the Listening Lounge • Live Nutrition &amp; Ingredients via Spoonacular
          </p>
        </div>

        <div className="border border-white/15 bg-[#0c0c0e] p-8 sm:p-14 md:p-20 space-y-16">
          {[
            { numeral: 'Act I', title: 'First Press', items: firstPress },
            { numeral: 'Act II', title: 'Main Tracks', items: mainTracks },
            { numeral: 'Act III', title: 'Encore', items: encores },
          ].map((section) => (
            <div key={section.title} className="space-y-8">
              <div className="flex items-center gap-4">
                <span className="font-serif-editorial italic text-zinc-500 text-lg">
                  {section.numeral}
                </span>
                <h3 className="text-xs uppercase tracking-[0.32em] text-zinc-200">
                  {section.title}
                </h3>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              <div className="space-y-8">
                {section.items.map((dish) => (
                  <div key={dish.trackId} className="space-y-1.5">
                    <div className="flex items-baseline">
                      <h4 className="font-serif-editorial text-2xl md:text-[26px] font-normal text-white">
                        {dish.fallbackTitle}
                      </h4>
                      <span className="menu-leader" />
                      <span className="font-serif-editorial text-xl text-zinc-200">
                        ${dish.price}
                      </span>
                    </div>
                    <p className="font-serif-editorial italic text-sm text-zinc-400">
                      Inspired by “{dish.song}” — {dish.artist} ({dish.year}) &nbsp;•&nbsp; Paired with {dish.pairedWine}
                    </p>
                    <p className="text-xs text-zinc-500 max-w-2xl leading-relaxed pt-0.5">
                      {dish.linerNotes}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-zinc-400 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-zinc-300" />
              Inspect live macros, full ingredient profiles, and custom searches on the interactive menu.
            </p>
            <Link
              href="/menu"
              className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.26em] text-white hover:text-zinc-300 border-b border-white/40 pb-1"
            >
              Open Full Interactive Menu <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. THE CELLAR & SOMMELIER ARCHITECTURAL LEDGER */}
      <section className="border-y border-white/10 bg-[#0b0b0d]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-28 md:py-36 space-y-14">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-[0.38em] text-zinc-500">
                III. Catskills Estate Allocations
              </span>
              <h2 className="font-serif-editorial text-4xl md:text-6xl font-light text-white">
                Current Cellar Releases
              </h2>
            </div>
            <Link
              href="/cellar"
              className="inline-flex items-center gap-3 px-7 py-3.5 border border-white/25 hover:border-white text-[11px] uppercase tracking-[0.25em] text-zinc-100 transition-colors"
            >
              Consult Spoonacular Sommelier <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 border-t border-l border-white/10">
            {CELLAR_RELEASES.slice(0, 3).map((wine) => (
              <div
                key={wine.id}
                className="border-r border-b border-white/10 p-10 flex flex-col justify-between space-y-8 hover:bg-white/[0.02] transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                    <span>Estate Bottled</span>
                    <span>ABV {wine.abv}</span>
                  </div>
                  <h3 className="font-serif-editorial text-3xl font-light text-white">
                    {wine.name}
                  </h3>
                  <p className="font-serif-editorial italic text-sm text-zinc-400">
                    {wine.trackInspiration}
                  </p>
                  <p className="text-xs text-zinc-400 leading-relaxed font-light">
                    {wine.notes}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs tracking-widest uppercase text-zinc-300">
                  <span>Glass ${wine.glassPrice}</span>
                  <span className="text-white">Bottle ${wine.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PRIVATE DINING & RESERVATION INVITATION */}
      <section className="max-w-5xl mx-auto px-6 md:px-10 py-28 md:py-36 text-center space-y-8">
        <span className="text-[10px] uppercase tracking-[0.38em] text-zinc-500">
          IV. Hospitality
        </span>
        <h2 className="font-serif-editorial text-4xl md:text-6xl font-light text-white leading-tight">
          Thirty-Eight Seats. <br />
          <span className="italic text-zinc-400">One Unhurried Seating Per Table.</span>
        </h2>
        <p className="text-sm md:text-base text-zinc-400 max-w-xl mx-auto font-light leading-relaxed">
          Reservations release thirty days in advance at 10:00 AM EST. Guests may request a 2000s–2010s record for our evening turntable rotation upon booking.
        </p>
        <div className="pt-4">
          <Link
            href="/reservations"
            className="inline-block px-12 py-4 bg-zinc-100 hover:bg-white text-zinc-950 text-[11px] font-medium uppercase tracking-[0.3em] transition-colors"
          >
            Book Your Table
          </Link>
        </div>
      </section>
    </div>
  );
}