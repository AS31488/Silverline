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
    setLoading(true);
    fetch(`/api/spoonacular/recipe/${dish.spoonacularId}`)
      .then((res) => res.json())
      .then((data) => {
        setDetails(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [dish]);

  if (!dish) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-zinc-950 border border-zinc-800 max-w-2xl w-full overflow-hidden">
        <div className="relative h-64 bg-zinc-900">
          <img
            src={dish.image}
            alt={dish.title}
            className="w-full h-full object-cover monochrome-media"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-zinc-950/90 border border-zinc-700 text-zinc-200 hover:text-white"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-4 bg-zinc-950/90 border border-zinc-800 px-3 py-1.5 flex items-center gap-2">
            <Disc className="w-3.5 h-3.5 text-zinc-300" />
            <span className="text-xs tracking-wider text-zinc-200">
              {dish.song} — {dish.artist} ({dish.year})
            </span>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                {dish.course} • {dish.calories} kcal
              </span>
              <h3 className="font-serif-editorial text-3xl text-zinc-50 mt-1">
                {dish.title}
              </h3>
            </div>
            <span className="font-serif-editorial text-2xl text-zinc-200">
              ${dish.price}
            </span>
          </div>

          <p className="text-sm text-zinc-300 leading-relaxed">{dish.linerNotes}</p>

          {loading ? (
            <p className="text-xs uppercase tracking-widest text-zinc-500">
              Loading Spoonacular culinary & nutrition data...
            </p>
          ) : (
            details && (
              <div className="grid md:grid-cols-2 gap-6 border-t border-zinc-800 pt-5">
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

          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={onClose}
              className="px-5 py-2.5 border border-zinc-700 text-xs uppercase tracking-widest text-zinc-300 hover:border-zinc-400"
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
              className="px-6 py-2.5 bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold uppercase tracking-[0.2em]"
            >
              Add to Tasting Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}