import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050506] text-zinc-400">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5 space-y-4">
          <h3 className="font-serif-editorial text-3xl tracking-[0.28em] font-light text-white">
            SILVERLINE
          </h3>
          <p className="text-xs text-zinc-400 max-w-sm leading-relaxed font-light">
            A cool-climate Catskills estate winery and vinyl listening dining room. Seasonal plates and cellar allocations scored to 2000s–2010s Adult Contemporary records.
          </p>
          <p className="text-[11px] uppercase tracking-[0.22em] text-zinc-500 pt-2">
            Evening Attire Suggested • Reservations Recommended
          </p>
        </div>

        <div className="md:col-span-3 space-y-3">
          <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-200 mb-4">
            Estate &amp; Dining
          </p>
          <div className="flex flex-col space-y-2.5 text-xs tracking-wider">
            <Link href="/menu" className="text-zinc-400 hover:text-white transition-colors">
              The Tasting Menu
            </Link>
            <Link href="/cellar" className="text-zinc-400 hover:text-white transition-colors">
              Cellar &amp; Sommelier
            </Link>
            <Link href="/events" className="text-zinc-400 hover:text-white transition-colors">
              Vinyl Listening Sessions
            </Link>
            <Link href="/reservations" className="text-zinc-400 hover:text-white transition-colors">
              Table Reservations
            </Link>
          </div>
        </div>

        <div className="md:col-span-4 space-y-2.5 text-xs font-light">
          <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-200 mb-4">
            Location &amp; Hours
          </p>
          <p className="text-zinc-300">418 Old Quarry Ridge Road</p>
          <p className="text-zinc-500 pb-3">Tannersville, NY 12485 • Hudson Valley AVA</p>
          <p>Thu – Fri &nbsp;·&nbsp; 5:00 PM – 11:00 PM</p>
          <p>Saturday &nbsp;·&nbsp; 12:00 PM – 12:00 AM</p>
          <p>Sunday &nbsp;·&nbsp; 12:00 PM – 9:00 PM</p>
        </div>
      </div>

      <div className="border-t border-white/5 py-6 px-6 md:px-10 max-w-7xl mx-auto flex flex-wrap justify-between gap-4 text-[10px] uppercase tracking-[0.26em] text-zinc-600">
        <span>© {new Date().getFullYear()} Silverline Estate Winery &amp; Kitchen</span>
        <span>Powered by Spoonacular Culinary &amp; Sommelier API</span>
      </div>
    </footer>
  );
}