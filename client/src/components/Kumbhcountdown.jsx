import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Maha Kumbh 2025 key bathing dates (Shahi Snans)
const KUMBH_EVENTS = [
  { label: 'Mauni Amavasya Snan',  date: new Date('2025-01-29'), emoji: '🪔' },
  { label: 'Basant Panchami Snan', date: new Date('2025-02-03'), emoji: '🌸' },
  { label: 'Magh Purnima Snan',    date: new Date('2025-02-12'), emoji: '🌕' },
  { label: 'Maha Shivaratri Snan', date: new Date('2025-02-26'), emoji: '🙏' },
  { label: 'Kumbh End Date',       date: new Date('2025-02-26'), emoji: '🕉️' },
];

function pad(n) { return String(n).padStart(2, '0'); }

function getTimeLeft(target) {
  const diff = target - Date.now();
  if (diff <= 0) return null;
  const days    = Math.floor(diff / 86400000);
  const hours   = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return { days, hours, minutes, seconds };
}

export default function KumbhCountdown() {
  const [now, setNow]       = useState(Date.now());
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  // Pick the next upcoming event, or fallback to last
  const upcoming = KUMBH_EVENTS.find(e => e.date > now) || KUMBH_EVENTS[KUMBH_EVENTS.length - 1];
  const tl = getTimeLeft(upcoming.date);
  const allPast = !KUMBH_EVENTS.some(e => e.date > now);

  return (
    <div className="w-full">
      {/* ── Urgency Banner ───────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-orange-600 via-orange-500 to-yellow-500 text-white px-4 py-3 rounded-2xl shadow-xl"
      >
        {/* Top row */}
        <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xl animate-bounce">{upcoming.emoji}</span>
            <div>
              <p className="font-bold text-sm md:text-base leading-tight">Maha Kumbh 2025</p>
              <p className="text-xs text-orange-100 leading-tight">
                {allPast ? 'All major events completed' : `Next: ${upcoming.label}`}
              </p>
            </div>
          </div>

          {/* Live dot */}
          <div className="flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <span className="text-xs font-semibold">LIVE</span>
          </div>
        </div>

        {/* Countdown digits */}
        {tl && !allPast ? (
          <div className="grid grid-cols-4 gap-2">
            {[
              { val: tl.days,    label: 'Days'    },
              { val: tl.hours,   label: 'Hours'   },
              { val: tl.minutes, label: 'Mins'    },
              { val: tl.seconds, label: 'Secs'    },
            ].map(({ val, label }) => (
              <div key={label} className="bg-white/20 rounded-xl p-2 text-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={val}
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0,   opacity: 1  }}
                    exit={{ y: 10,  opacity: 0  }}
                    transition={{ duration: 0.2 }}
                    className="text-2xl md:text-3xl font-bold tabular-nums"
                  >
                    {pad(val)}
                  </motion.div>
                </AnimatePresence>
                <div className="text-xs text-orange-100 font-medium">{label}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white/20 rounded-xl p-3 text-center">
            <p className="font-bold">Kumbh Mela 2025 has concluded</p>
            <p className="text-xs text-orange-100">Next Kumbh: Nashik 2027</p>
          </div>
        )}

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-3 w-full text-xs text-orange-100 hover:text-white flex items-center justify-center gap-1 transition-colors"
        >
          {expanded ? '▲ Hide bathing dates' : '▼ View all Shahi Snan dates'}
        </button>
      </motion.div>

      {/* ── Expandable Event List ────────────────────────────────────────── */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-white rounded-2xl shadow-lg mt-2 p-4 space-y-2">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Shahi Snan Schedule</p>
              {KUMBH_EVENTS.map((ev, i) => {
                const past = ev.date < now;
                return (
                  <div key={i} className={`flex items-center justify-between p-3 rounded-xl ${past ? 'bg-gray-50 opacity-60' : 'bg-orange-50 border border-orange-100'}`}>
                    <div className="flex items-center gap-2">
                      <span>{ev.emoji}</span>
                      <span className={`text-sm font-medium ${past ? 'text-gray-500 line-through' : 'text-gray-800'}`}>{ev.label}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-gray-500">
                        {ev.date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                      {past
                        ? <div className="text-xs text-gray-400 mt-0.5">Completed</div>
                        : <div className="text-xs text-orange-600 font-semibold mt-0.5">Upcoming</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}