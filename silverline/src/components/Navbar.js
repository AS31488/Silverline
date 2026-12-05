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

  const solidHeader = scrolled || !isHome || mobileMenuOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        solidHeader
          ? 'bg-[#070708]/92 backdrop-blur-md border-b border-white/10 py-4'
          : 'bg-gradient-to-b from-black/80 via-black/35 to-transparent py-7'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-3 items-center">
        {/* Left Navigation */}
        <nav className="hidden lg:flex items-center gap-9">
          {LEFT_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[11px] uppercase tracking-[0.26em] transition-colors ${
                pathname === link.href
                  ? 'text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Trigger (Left on small screens) */}
        <div className="lg:hidden">
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 text-zinc-200 hover:text-white"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Centered Estate Wordmark */}
        <Link href="/" className="text-center group">
          <span className="font-serif-editorial text-2xl md:text-3xl tracking-[0.32em] font-light text-white block leading-none">
            SILVERLINE
          </span>
          <span className="text-[9px] uppercase tracking-[0.4em] text-zinc-400 block mt-1.5">
            Catskills • Est. 2018
          </span>
        </Link>

        {/* Right Navigation & Cellar Bag */}
        <div className="flex items-center justify-end gap-7">
          <nav className="hidden lg:flex items-center gap-9">
            {RIGHT_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[11px] uppercase tracking-[0.26em] transition-colors ${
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
            className="flex items-center gap-2 border border-white/20 hover:border-white px-3.5 py-2 text-[10px] uppercase tracking-[0.24em] text-zinc-100 transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Cellar</span>
            <span className="text-zinc-400">({totalCount})</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#070708] border-t border-white/10 mt-4 px-8 py-8 space-y-5">
          {[...LEFT_LINKS, ...RIGHT_LINKS].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xs uppercase tracking-[0.28em] text-zinc-300 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}