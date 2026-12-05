'use client';

import { useEffect, useState } from 'react';
import { Search, Disc, Wine, Sparkles } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import DishModal from '@/components/DishModal';

const COURSES = ['All', 'First Press', 'Main Tracks', 'Encore'];
const DIETS = ['All', 'Vegetarian', 'Gluten-Free', 'Pescatarian'];

export default function MenuPage() {
  const { addItem } = useCart();
  const [dishes, setDishes] = useState([]);
  const [course, setCourse] = useState('All');
  const [diet, setDiet] = useState('All');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [isLiveApi, setIsLiveApi] = useState(false);
  const [selectedDish, setSelectedDish] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    const params = new URLSearchParams({
      course,
      diet,
      query,
    });

    fetch(`/api/spoonacular/menu?${params.toString()}`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => {
        setDishes(data.dishes || []);
        setIsLiveApi(Boolean(data.live));
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setLoading(false);
      });

    return () => controller.abort();
  }, [course, diet, query]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-12">
      {/* Header */}
      <div className="border-b border-zinc-800 pb-8 flex flex-wrap items-end justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-[0.26em] text-zinc-500">
            Seasonal Catskills Kitchen • 2000–2015 Tracklist
          </span>
          <h1 className="font-serif-editorial text-5xl text-zinc-50">
            The Soundtrack Menu
          </h1>
          <p className="text-sm text-zinc-400 max-w-2xl">
            Search by artist, song title, or culinary ingredient. Click any dish to inspect live Spoonacular nutritional macros, ingredients, and sommelier pairing notes.
          </p>
        </div>

        <div className="flex items-center gap-2 border border-zinc-800 bg-zinc-900/60 px-3.5 py-2 text-[11px] uppercase tracking-widest text-zinc-400">
          <Sparkles className="w-3.5 h-3.5 text-zinc-200" />
          <span>
            {isLiveApi ? 'Spoonacular Live Feed Active' : 'Estate Curated Mode'}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="grid lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-5 relative">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Norah Jones, duck, burrata, Coldplay..."
            className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-400 outline-none pl-10 pr-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500"
          />
        </div>

        <div className="lg:col-span-4 flex flex-wrap gap-2">
          {COURSES.map((c) => (
            <button
              key={c}
              onClick={() => setCourse(c)}
              className={`px-3.5 py-2 text-xs uppercase tracking-widest border transition-colors ${
                course === c
                  ? 'bg-zinc-100 text-zinc-950 border-zinc-100 font-semibold'
                  : 'border-zinc-800 text-zinc-400 hover:border-zinc-600'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="lg:col-span-3 flex flex-wrap gap-2 lg:justify-end">
          {DIETS.map((d) => (
            <button
              key={d}
              onClick={() => setDiet(d)}
              className={`px-3 py-2 text-[11px] uppercase tracking-wider border transition-colors ${
                diet === d
                  ? 'bg-zinc-800 text-zinc-100 border-zinc-400'
                  : 'border-zinc-800 text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      {loading ? (
        <div className="py-20 text-center text-xs uppercase tracking-[0.25em] text-zinc-500">
          Curating plates & querying Spoonacular...
        </div>
      ) : dishes.length === 0 ? (
        <div className="py-20 text-center border border-zinc-800 p-10">
          <p className="font-serif-editorial text-2xl text-zinc-300">
            No tracks or dishes matched your filter.
          </p>
          <button
            onClick={() => {
              setCourse('All');
              setDiet('All');
              setQuery('');
            }}
            className="mt-4 px-5 py-2 border border-zinc-700 text-xs uppercase tracking-widest text-zinc-200"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
          {dishes.map((dish) => (
            <div
              key={dish.trackId}
              className="group border border-zinc-800 bg-zinc-900/30 grid sm:grid-cols-12 overflow-hidden"
            >
              <div
                onClick={() => setSelectedDish(dish)}
                className="sm:col-span-5 h-56 sm:h-auto overflow-hidden bg-zinc-900 cursor-pointer border-b sm:border-b-0 sm:border-r border-zinc-800"
              >
                <img
                  src={dish.image}
                  alt={dish.title}
                  className="w-full h-full object-cover monochrome-media"
                />
              </div>

              <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                    <span className="flex items-center gap-1.5">
                      <Disc className="w-3.5 h-3.5" /> “{dish.song}” • {dish.year}
                    </span>
                    <span>{dish.course}</span>
                  </div>

                  <p className="text-xs text-zinc-500">{dish.artist}</p>

                  <h2
                    onClick={() => setSelectedDish(dish)}
                    className="font-serif-editorial text-2xl text-zinc-100 hover:underline cursor-pointer"
                  >
                    {dish.title}
                  </h2>

                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {dish.linerNotes}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-zinc-800">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-400 flex items-center gap-1.5">
                      <Wine className="w-3.5 h-3.5" /> {dish.pairedWine}
                    </span>
                    <span className="font-serif-editorial text-xl text-zinc-50">
                      ${dish.price}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={() => setSelectedDish(dish)}
                      className="text-[11px] uppercase tracking-widest text-zinc-400 hover:text-zinc-100 underline"
                    >
                      Nutrition & Ingredients
                    </button>
                    <button
                      onClick={() =>
                        addItem({
                          id: dish.trackId,
                          name: dish.title,
                          price: dish.price,
                          category: `${dish.course} • ${dish.song}`,
                        })
                      }
                      className="px-4 py-2 bg-zinc-100 hover:bg-white text-zinc-950 text-[11px] font-semibold uppercase tracking-widest"
                    >
                      + Pre-Order
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </div>
  );
}