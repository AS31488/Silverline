import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/Navbar';
import CartDrawer from '@/components/CartDrawer';
import Footer from '@/components/Footer';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#070708',
};

export const metadata = {
  title: 'SILVERLINE | Catskills Estate Winery & Listening Dining Room',
  description:
    'High-altitude Hudson Valley wines and a five-course seasonal tasting menu curated around 2000s–2010s Adult Contemporary vinyl pressings.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="film-grain min-h-dvh flex flex-col bg-[#070708] text-zinc-100 antialiased overflow-x-clip selection:bg-zinc-200 selection:text-zinc-950">
        <CartProvider>
          <Navbar />
          <CartDrawer />
          <main className="flex-1 w-full overflow-x-clip">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}