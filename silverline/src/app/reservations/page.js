'use client';

import { useState } from 'react';
import { CheckCircle2, Disc3 } from 'lucide-react';

const SEATING_AREAS = [
  {
    name: 'The Vinyl Listening Room',
    desc: 'Intimate low-lit tables beside our McIntosh tube system and record library.',
  },
  {
    name: 'Candlelight Barrel Cellar',
    desc: 'Surrounded by French oak puncheons; ideal for 4-course tasting flights.',
  },
  {
    name: 'Main Dining Room',
    desc: 'Floor-to-ceiling black steel windows overlooking the Catskill ridge.',
  },
  {
    name: 'Firepit Vineyard Terrace',
    desc: 'Heated stone terrace seating at the edge of our Riesling block.',
  },
];

export default function ReservationsPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    date: '2026-12-12',
    time: '7:30 PM',
    guests: '2',
    seating: SEATING_AREAS[0].name,
    songRequest: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Booking failed.');
      } else {
        setConfirmation(data);
      }
    } catch {
      setError('Network error submitting reservation.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-16 space-y-12">
      <div className="border-b border-zinc-800 pb-8 space-y-3">
        <span className="text-xs uppercase tracking-[0.26em] text-zinc-500">
          Dinner & Tasting Experiences
        </span>
        <h1 className="font-serif-editorial text-5xl text-zinc-50">
          Reserve Your Table
        </h1>
        <p className="text-sm text-zinc-400 max-w-xl">
          Every reservation includes an optional 2000s–2010s vinyl request for our evening selector’s turntable rotation.
        </p>
      </div>

      {confirmation ? (
        <div className="border border-zinc-700 bg-zinc-900/50 p-10 text-center space-y-5">
          <CheckCircle2 className="w-12 h-12 text-zinc-100 mx-auto" />
          <span className="text-xs uppercase tracking-[0.25em] text-zinc-400 block">
            Confirmation #{confirmation.confirmationCode}
          </span>
          <h2 className="font-serif-editorial text-4xl text-zinc-50">
            We Look Forward to Hosting You, {confirmation.reservation.name}
          </h2>
          <p className="text-sm text-zinc-300 max-w-md mx-auto">
            Table for {confirmation.reservation.guests} on{' '}
            <strong>{confirmation.reservation.date}</strong> at{' '}
            <strong>{confirmation.reservation.time}</strong> in{' '}
            <strong>{confirmation.reservation.seating}</strong>.
          </p>
          <p className="text-xs text-zinc-400">
            Vinyl Request Logged: “{confirmation.reservation.songRequest}”
          </p>
          <button
            onClick={() => setConfirmation(null)}
            className="mt-4 px-6 py-3 border border-zinc-600 text-xs uppercase tracking-widest text-zinc-200 hover:border-white"
          >
            Modify or Book Another Table
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-6 space-y-4">
            <label className="block text-xs uppercase tracking-[0.2em] text-zinc-400">
              1. Choose Your Setting
            </label>
            <div className="space-y-3">
              {SEATING_AREAS.map((area) => (
                <button
                  type="button"
                  key={area.name}
                  onClick={() => setForm({ ...form, seating: area.name })}
                  className={`w-full text-left p-4 border transition-colors ${
                    form.seating === area.name
                      ? 'border-zinc-200 bg-zinc-900'
                      : 'border-zinc-800 bg-zinc-950 hover:border-zinc-600'
                  }`}
                >
                  <p className="font-serif-editorial text-xl text-zinc-100">
                    {area.name}
                  </p>
                  <p className="text-xs text-zinc-400 mt-1">{area.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-6 space-y-5">
            <label className="block text-xs uppercase tracking-[0.2em] text-zinc-400">
              2. Party & Vinyl Request
            </label>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <span className="text-[11px] text-zinc-500 block mb-1">Date</span>
                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 px-3 py-2.5 text-xs text-zinc-100"
                />
              </div>
              <div>
                <span className="text-[11px] text-zinc-500 block mb-1">Time</span>
                <select
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 px-3 py-2.5 text-xs text-zinc-100"
                >
                  <option>5:30 PM</option>
                  <option>6:30 PM</option>
                  <option>7:30 PM</option>
                  <option>8:30 PM</option>
                  <option>9:30 PM</option>
                </select>
              </div>
              <div>
                <span className="text-[11px] text-zinc-500 block mb-1">Guests</span>
                <select
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 px-3 py-2.5 text-xs text-zinc-100"
                >
                  {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <span className="text-[11px] text-zinc-500 block mb-1">Full Name</span>
              <input
                type="text"
                required
                placeholder="Jordan Vance"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm text-zinc-100"
              />
            </div>

            <div>
              <span className="text-[11px] text-zinc-500 block mb-1">Email Address</span>
              <input
                type="email"
                required
                placeholder="jordan@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm text-zinc-100"
              />
            </div>

            <div>
              <span className="text-[11px] text-zinc-400 flex items-center gap-1.5 mb-1">
                <Disc3 className="w-3.5 h-3.5" /> 2000s–2010s Song Request (Optional)
              </span>
              <input
                type="text"
                placeholder='e.g., "Gravity" by John Mayer or "The Scientist" by Coldplay'
                value={form.songRequest}
                onChange={(e) => setForm({ ...form, songRequest: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm text-zinc-100"
              />
            </div>

            {error && <p className="text-xs text-zinc-300 underline">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold uppercase tracking-[0.22em] transition-colors"
            >
              {submitting ? 'Confirming Table...' : 'Complete Reservation'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}