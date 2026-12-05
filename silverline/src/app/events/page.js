'use client';

import { useState } from 'react';
import { Calendar, Music, CheckCircle2 } from 'lucide-react';

const SESSIONS = [
  {
    date: 'Every Friday • 8:30 PM',
    title: '2002 Acoustic Pressing: Come Away With Me & Parachutes',
    desc: 'Full album playback on McIntosh reference audio paired with a four-glass late-night Riesling and Pinot Noir flight.',
  },
  {
    date: 'December 19 • 7:00 PM',
    title: 'Candlelight Unplugged: Hudson Valley String Quartet',
    desc: 'Chamber arrangements of 2000s–2010s ballads by Alicia Keys, Adele, Keane, and Snow Patrol in the Barrel Cellar.',
  },
  {
    date: 'January 16 • 6:30 PM',
    title: 'Winemaker’s Library Vintage Dinner',
    desc: 'Five-course tasting menu exploring vertical vintages of Silverline Cabernet Franc from 2016 to 2021.',
  },
];

export default function EventsPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 space-y-16">
      <div className="border-b border-zinc-800 pb-8 space-y-3">
        <span className="text-xs uppercase tracking-[0.26em] text-zinc-500">
          Listening Room & Private Cellar Buyouts
        </span>
        <h1 className="font-serif-editorial text-5xl text-zinc-50">
          Acoustic Sessions
        </h1>
        <p className="text-sm text-zinc-400 max-w-2xl">
          Intimate vinyl listening nights, unplugged chamber tributes, and private estate gatherings in the Catskills.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {SESSIONS.map((event) => (
          <div
            key={event.title}
            className="border border-zinc-800 bg-zinc-900/30 p-7 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5" /> {event.date}
              </span>
              <h2 className="font-serif-editorial text-2xl text-zinc-100">
                {event.title}
              </h2>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {event.desc}
              </p>
            </div>

            <div className="pt-4 border-t border-zinc-800 flex items-center gap-2 text-xs text-zinc-300">
              <Music className="w-3.5 h-3.5" /> Included with evening dinner seating
            </div>
          </div>
        ))}
      </div>

      {/* Private Event Inquiry */}
      <div className="border border-zinc-800 bg-zinc-900/40 p-8 md:p-12 grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-zinc-500">
            Private Gatherings
          </span>
          <h2 className="font-serif-editorial text-3xl text-zinc-50">
            Host in the Barrel Cellar
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Available for milestone dinners, rehearsal evenings, and executive retreats for 14 to 48 guests—complete with a bespoke vinyl playlist and custom tasting menu.
          </p>
        </div>

        {sent ? (
          <div className="border border-zinc-700 bg-zinc-950 p-6 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-zinc-200 mx-auto" />
            <p className="font-serif-editorial text-2xl text-zinc-100">
              Inquiry Received
            </p>
            <p className="text-xs text-zinc-400">
              Our Catskills events director will respond within 24 hours with cellar availability.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-3"
          >
            <input
              type="text"
              required
              placeholder="Your Name"
              className="w-full bg-zinc-950 border border-zinc-800 px-4 py-3 text-sm text-zinc-100"
            />
            <input
              type="email"
              required
              placeholder="Email Address"
              className="w-full bg-zinc-950 border border-zinc-800 px-4 py-3 text-sm text-zinc-100"
            />
            <input
              type="text"
              required
              placeholder="Estimated Guest Count & Preferred Date"
              className="w-full bg-zinc-950 border border-zinc-800 px-4 py-3 text-sm text-zinc-100"
            />
            <button
              type="submit"
              className="w-full py-3.5 bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold uppercase tracking-[0.22em]"
            >
              Request Private Event Dossier
            </button>
          </form>
        )}
      </div>
    </div>
  );
}