'use client';

import { useEffect, useState } from 'react';
import { Wine, Sparkles, Check } from 'lucide-react';
import { CELLAR_RELEASES } from '@/data/catalog';
import { useCart } from '@/context/CartContext';

export default function CellarPage() {
  const { addItem } = useCart();
  const [selectedVarietal, setSelectedVarietal] = useState('pinot_noir');
  const [pairingData, setPairingData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/spoonacular/wine?wine=${selectedVarietal}`)
      .then((res) => res.json())
      .then((data) => {
        setPairingData(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [selectedVarietal]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">
      {/* Header */}
      <div className="border-b border-zinc-800 pb-8 space-y-3">
        <span className="text-xs uppercase tracking-[0.26em] text-zinc-500">
          Catskill Mountains Viticulture • Hudson Valley AVA
        </span>
        <h1 className="font-serif-editorial text-5xl text-zinc-50">
          The Cellar & Sommelier
        </h1>
        <p className="text-sm text-zinc-400 max-w-2xl">
          Grown on fractured Devonian shale at 1,400 feet. Select any estate varietal below to consult our Spoonacular-powered pairing engine, or add bottles and tasting flights to your cellar bag.
        </p>
      </div>

      {/* Interactive Spoonacular Wine Pairing Engine */}
      <section className="border border-zinc-800 bg-zinc-900/40 p-8 md:p-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-zinc-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-zinc-200" /> Interactive Sommelier Engine
            </span>
            <h2 className="font-serif-editorial text-3xl text-zinc-50 mt-1">
              Match a Varietal to the Table
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'riesling', label: 'Dry Riesling' },
              { id: 'pinot_noir', label: 'Pinot Noir' },
              { id: 'cabernet_franc', label: 'Cabernet Franc' },
              { id: 'chardonnay', label: 'Chardonnay' },
              { id: 'rose', label: 'Dry Rosé' },
              { id: 'sparkling_wine', label: 'Brut Sparkling' },
            ].map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedVarietal(v.id)}
                className={`px-4 py-2 text-xs uppercase tracking-widest border transition-colors ${
                  selectedVarietal === v.id
                    ? 'bg-zinc-100 text-zinc-950 border-zinc-100 font-semibold'
                    : 'border-zinc-700 text-zinc-300 hover:border-zinc-400'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <p className="text-xs uppercase tracking-widest text-zinc-500">
            Consulting Spoonacular sommelier database...
          </p>
        ) : (
          pairingData && (
            <div className="grid md:grid-cols-12 gap-8 border-t border-zinc-800 pt-6">
              <div className="md:col-span-7 space-y-3">
                <h3 className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                  Tasting & Structural Pairing Notes
                </h3>
                <p className="text-base text-zinc-200 leading-relaxed">
                  {pairingData.pairingText}
                </p>
              </div>

              <div className="md:col-span-5 border border-zinc-800 bg-zinc-950 p-5 space-y-3">
                <h4 className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                  Ideal Culinary Counterparts
                </h4>
                <div className="flex flex-wrap gap-2">
                  {pairingData.pairedDishes?.map((item, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-zinc-800 bg-zinc-900 text-xs text-zinc-200 capitalize"
                    >
                      <Check className="w-3 h-3 text-zinc-400" /> {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )
        )}
      </section>

      {/* Bottle Allocation Grid */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="font-serif-editorial text-3xl text-zinc-50">
            Estate Bottle Allocations
          </h2>
          <button
            onClick={() =>
              addItem({
                id: 'flight-4-pour',
                name: '2000s–2010s Acoustic 4-Pour Tasting Flight',
                price: 36,
                category: 'Tasting Room Flight',
              })
            }
            className="px-5 py-2.5 border border-zinc-400 hover:bg-zinc-100 hover:text-zinc-950 text-xs uppercase tracking-[0.2em] transition-colors"
          >
            + Add 4-Pour Tasting Flight ($36)
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CELLAR_RELEASES.map((wine) => (
            <div
              key={wine.id}
              className="border border-zinc-800 bg-zinc-900/30 p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                  <span className="flex items-center gap-1.5">
                    <Wine className="w-3.5 h-3.5" /> ABV {wine.abv}
                  </span>
                  <button
                    onClick={() => setSelectedVarietal(wine.varietal)}
                    className="underline hover:text-zinc-200"
                  >
                    Inspect Pairing
                  </button>
                </div>

                <p className="text-xs text-zinc-400">{wine.trackInspiration}</p>

                <h3 className="font-serif-editorial text-2xl text-zinc-50">
                  {wine.name}
                </h3>

                <p className="text-xs text-zinc-400 leading-relaxed">
                  {wine.notes}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-zinc-800">
                <div className="flex justify-between text-xs text-zinc-300">
                  <span>Tasting Glass: ${wine.glassPrice}</span>
                  <span className="font-semibold text-zinc-100">
                    750ml Bottle: ${wine.price}
                  </span>
                </div>

                <button
                  onClick={() =>
                    addItem({
                      id: wine.id,
                      name: wine.name,
                      price: wine.price,
                      category: 'Estate Bottle',
                    })
                  }
                  className="w-full py-3 bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
                >
                  Add Bottle to Cellar Bag
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}