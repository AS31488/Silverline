'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCart } from '@/context/CartContext';

const LEFT_LINKS = [
  { href: '/menu', label: 'Tasting Menu' },
  { href: '/cellar', label: 'The Cellar' },
];

const RIGHT_LINKS = [
  { href: '/events', label: 'Listening Room' },
  { href: '/reservations', label: 'Reservations' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { totalCount, setIsOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const solidHeader = scrolled || !isHome || mobileMenuOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        solidHeader
          ? 'bg-[#070708]/95 backdrop-blur-md border-b border-white/10 py-3.5 sm:py-4'
          : 'bg-gradient-to-b from-black/80 via-black/35 to-transparent py-5 sm:py-7'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-6">
        {/* Left Navigation (Desktop) */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-9 min-w-0">
          {LEFT_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap text-[10px] xl:text-[11px] uppercase tracking-[0.18em] xl:tracking-[0.26em] transition-colors ${
                pathname === link.href
                  ? 'text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile/Tablet Menu Trigger */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 -ml-2 text-zinc-200 hover:text-white min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Toggle Navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Centered Estate Wordmark */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="text-center shrink-0 px-2"
        >
          <span className="font-serif-editorial text-xl sm:text-2xl xl:text-3xl tracking-[0.24em] xl:tracking-[0.32em] font-light text-white block leading-none">
            SILVERLINE
          </span>
          <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.3em] xl:tracking-[0.4em] text-zinc-400 block mt-1">
            Catskills • Est. 2018
          </span>
        </Link>

        {/* Right Navigation & Cellar Bag */}
        <div className="flex items-center justify-end gap-4 xl:gap-7 min-w-0">
          <nav className="hidden lg:flex items-center gap-5 xl:gap-9">
            {RIGHT_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap text-[10px] xl:text-[11px] uppercase tracking-[0.18em] xl:tracking-[0.26em] transition-colors ${
                  pathname === link.href
                    ? 'text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open Cellar Bag"
            className="shrink-0 flex items-center gap-1.5 sm:gap-2 border border-white/20 hover:border-white px-2.5 sm:px-3.5 py-2 min-h-[40px] text-[10px] uppercase tracking-[0.2em] text-zinc-100 transition-colors whitespace-nowrap"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Cellar</span>
            <span className="text-zinc-400">({totalCount})</span>
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[68px] sm:top-[76px] bottom-0 bg-[#070708]/98 backdrop-blur-lg border-t border-white/10 px-6 py-10 flex flex-col justify-between overflow-y-auto">
          <nav className="space-y-2">
            {[{ href: '/', label: 'The Estate' }, ...LEFT_LINKS, ...RIGHT_LINKS].map(
              (link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-4 border-b border-white/10 font-serif-editorial text-3xl font-light tracking-wide transition-colors ${
                    pathname === link.href ? 'text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="pt-8 space-y-2 text-[11px] uppercase tracking-[0.22em] text-zinc-500">
            <p className="text-zinc-300">418 Old Quarry Ridge Road, Tannersville, NY</p>
            <p>Thu–Sun • Reservations Recommended</p>
          </div>
        </div>
      )}
    </header>
  );
}