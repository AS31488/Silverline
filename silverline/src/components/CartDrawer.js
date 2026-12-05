'use client';

import { X, Plus, Minus, Trash2, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
  } = useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      clearCart();
      setCheckedOut(false);
      setIsOpen(false);
    }, 2400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="w-full sm:max-w-md bg-zinc-950 border-l border-zinc-800 h-dvh flex flex-col justify-between p-5 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div>
            <h2 className="font-serif-editorial text-2xl tracking-wider text-zinc-50">
              Cellar &amp; Tasting Order
            </h2>
            <p className="text-xs text-zinc-500 uppercase tracking-widest mt-0.5">
              Estate Pickup &amp; Table Pre-Selection
            </p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 text-zinc-400 hover:text-zinc-50 min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Close Drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto py-6 space-y-5">
          {checkedOut ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-zinc-200" />
              <p className="font-serif-editorial text-2xl text-zinc-50">
                Order Sent to the Cellar
              </p>
              <p className="text-sm text-zinc-400 max-w-xs">
                Your bottles and tasting selections will be waiting chilled at the Catskills tasting bar.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <p className="font-serif-editorial text-xl text-zinc-400">
                Your cellar bag is empty.
              </p>
              <p className="text-xs text-zinc-500 mt-2 max-w-xs">
                Add estate vintages or pre-select dishes from our 2000s–2010s soundtrack menu.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="border border-zinc-800 bg-zinc-900/50 p-4 flex items-start justify-between gap-4"
              >
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 block truncate">
                    {item.category}
                  </span>
                  <h3 className="font-serif-editorial text-lg text-zinc-100 leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    ${item.price.toFixed(2)} each
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="p-1.5 border border-zinc-700 hover:border-zinc-400 text-zinc-300"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-xs w-5 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="p-1.5 border border-zinc-700 hover:border-zinc-400 text-zinc-300"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-1.5 text-zinc-500 hover:text-zinc-200 ml-1"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !checkedOut && (
          <div className="border-t border-zinc-800 pt-4 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400 uppercase tracking-widest text-xs">
                Estimated Subtotal
              </span>
              <span className="font-serif-editorial text-xl text-zinc-50">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full py-3.5 bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold uppercase tracking-[0.22em] transition-colors"
            >
              Reserve Cellar &amp; Table Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
}