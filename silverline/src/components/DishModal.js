'use client';

import { useEffect, useState } from 'react';
import { X, Disc, Wine, Flame } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function DishModal({ dish, onClose }) {
  const { addItem } = useCart();
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!dish) return;
    document.body.style.overflow = 'hidden';
    setLoading(true);
    fetch(`/api/spoonacular/recipe/${dish.spoonacularId}`)
      .then((res) => res.json())
      .then((data) => {
        setDetails(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));

    return () => {
      document.body.style.overflow = '';
    };
  }, [dish]);

  if (!dish) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-zinc-950 border-t sm:border border-zinc-800 max-w-2xl w-full max-h-[92dvh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-48 sm:h-64 bg-zinc-900">
          <img
            src={dish.image}
            alt={dish.title}
            className="w-full h-full object-cover monochrome-media"
          />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-2.5 bg-zinc-950/90 border border-zinc-700 text-zinc-200 hover:text-white min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-3 left-3 right-3 sm:right-auto bg-zinc-950/90 border border-zinc-800 px-3 py-1.5 flex items-center gap-2">
            <Disc className="w-3.5 h-3.5 text-zinc-300 shrink-0" />
            <span className="text-[11px] sm:text-xs tracking-wider text-zinc-200 truncate">
              {dish.song} — {dish.artist} ({dish.year})
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-8 space-y-5 sm:space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                {dish.course} • {dish.calories} kcal
              </span>
              <h3 className="font-serif-editorial text-2xl sm:text-3xl text-zinc-50 mt-1 leading-tight">
                {dish.title}
              </h3>
            </div>
            <span className="font-serif-editorial text-xl sm:text-2xl text-zinc-200 shrink-0">
              ${dish.price}
            </span>
          </div>

          <p className="text-sm text-zinc-300 leading-relaxed">{dish.linerNotes}</p>

          {loading ? (
            <p className="text-xs uppercase tracking-widest text-zinc-500">
              Loading Spoonacular culinary &amp; nutrition data...
            </p>
          ) : (
            details && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-zinc-800 pt-5">
                <div>
                  <h4 className="text-xs uppercase tracking-[0.2em] text-zinc-400 mb-2">
                    Key Ingredients (Spoonacular)
                  </h4>
                  <ul className="space-y-1.5 text-xs text-zinc-300">
                    {details.ingredients?.map((ing, idx) => (
                      <li key={idx} className="border-b border-zinc-900 pb-1">
                        {ing}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs uppercase tracking-[0.2em] text-zinc-400 mb-2 flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5" /> Macros
                    </h4>
                    <div className="grid grid-cols-3 gap-2">
                      {details.nutrition?.map((n) => (
                        <div
                          key={n.name}
                          className="border border-zinc-800 bg-zinc-900/60 p-2 text-center"
                        >
                          <span className="block text-xs font-semibold text-zinc-100">
                            {n.amount}
                          </span>
                          <span className="text-[10px] text-zinc-500 uppercase">
                            {n.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border border-zinc-800 bg-zinc-900/40 p-3">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 flex items-center gap-1.5">
                      <Wine className="w-3.5 h-3.5" /> Sommelier Pairing
                    </span>
                    <p className="text-xs text-zinc-200 mt-1 font-medium">
                      {dish.pairedWine}
                    </p>
                    <p className="text-[11px] text-zinc-400 mt-1">
                      {details.winePairingText}
                    </p>
                  </div>
                </div>
              </div>
            )
          )}

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-3 border border-zinc-700 text-xs uppercase tracking-widest text-zinc-300 hover:border-zinc-400"
            >
              Close
            </button>
            <button
              onClick={() => {
                addItem({
                  id: dish.trackId,
                  name: dish.title,
                  price: dish.price,
                  category: `${dish.course} • ${dish.song}`,
                });
                onClose();
              }}
              className="w-full sm:w-auto px-6 py-3 bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold uppercase tracking-[0.2em]"
            >
              Add to Tasting Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}