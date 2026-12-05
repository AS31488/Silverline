'use client';

import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';

const HERO_SCENES = [
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=85',
    alt: 'Dimly lit fine dining room at Silverline Estate',
    caption: '01 / The Dining Room',
  },
  {
    src: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=2070&q=85',
    alt: 'Crystal stemware and cool-climate vintage tasting',
    caption: '02 / Estate Vintage Service',
  },
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=85',
    alt: 'Five-course seasonal tasting plate',
    caption: '03 / Winter Harvest Tasting',
  },
];

// Uses silverline/public/hero-reel.mp4 (set to null to switch back to the 3-photo reel)
const OPTIONAL_VIDEO_SRC = '/hero-reel.mp4';

export default function HeroMedia() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || OPTIONAL_VIDEO_SRC) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <>
      {/* Full-Bleed Grayscale Media Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#070708]">
        {OPTIONAL_VIDEO_SRC ? (
          <video
            src={OPTIONAL_VIDEO_SRC}
            autoPlay
            muted
            loop
            playsInline
            poster={HERO_SCENES[0].src}
            className="w-full h-full object-cover object-center opacity-85"
            style={{
              filter: 'grayscale(100%) contrast(118%) brightness(120%)',
            }}
          />
        ) : (
          HERO_SCENES.map((scene, idx) => {
            const isActive = idx === activeIndex;
            return (
              <img
                key={scene.caption}
                src={scene.src}
                alt={scene.alt}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-[2200ms] ease-out ${
                  isActive
                    ? 'opacity-70 scale-105'
                    : 'opacity-0 scale-100 pointer-events-none'
                }`}
                style={{
                  filter: 'grayscale(100%) contrast(118%) brightness(105%)',
                }}
              />
            );
          })
        )}

        {/* Lighter Top/Bottom Fade for Readability Without Hiding the Pour */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070708]/65 via-[#070708]/20 to-[#070708]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,#070708_100%)] opacity-65" />
      </div>

      {/* Subtle Scene Selector Controls (Hidden when using Video) */}
      {!OPTIONAL_VIDEO_SRC && (
        <div className="hidden md:flex items-center gap-4 absolute right-10 bottom-20 z-20">
          <span className="text-[10px] uppercase tracking-[0.26em] text-zinc-400">
            {HERO_SCENES[activeIndex].caption}
          </span>
          <div className="flex items-center gap-1.5">
            {HERO_SCENES.map((scene, idx) => (
              <button
                key={scene.caption}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show ${scene.caption}`}
                className={`h-0.5 transition-all duration-500 ${
                  idx === activeIndex
                    ? 'w-7 bg-zinc-100'
                    : 'w-3 bg-zinc-600 hover:bg-zinc-400'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play hero reel' : 'Pause hero reel'}
            className="p-1.5 border border-white/20 hover:border-white text-zinc-300 hover:text-white transition-colors"
          >
            {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
          </button>
        </div>
      )}
    </>
  );
}