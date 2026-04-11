import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiCalendar, FiMapPin, FiUsers, FiClock, FiCheckCircle,
  FiXCircle, FiAlertCircle, FiTrendingUp, FiArrowRight,
} from 'react-icons/fi';
import { FaRupeeSign } from 'react-icons/fa';

const STATUS_CONFIG = {
  pending:   { label: 'Pending',   color: 'bg-yellow-100 text-yellow-700', icon: FiClock },
  confirmed: { label: 'Confirmed', color: 'bg-blue-100 text-blue-700',     icon: FiCheckCircle },
  active:    { label: 'Active',    color: 'bg-green-100 text-green-700',   icon: FiTrendingUp },
  completed: { label: 'Completed', color: 'bg-gray-100 text-gray-600',     icon: FiCheckCircle },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-600',       icon: FiXCircle },
};

const GROUP_ICONS = { family: '👨‍👩‍👧', solo: '🧍', group: '👥', mixed: '🔀' };

export default function MyTrips() {
  const { currentUser } = useSelector((s) => s.user);
  const navigate = useNavigate();

  const [active, setActive]   = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab]         = useState('active');
  const [cancelling, setCancelling] = useState(null);

  useEffect(() => {
    if (!currentUser) { navigate('/sign-in'); return; }
    (async () => {
      try {
        const res = await fetch('/api/trip/my', { credentials: 'include' });
        const data = await res.json();
        if (res.ok) {
          setActive(data.active  || []);
          setHistory(data.history || []);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, [currentUser, navigate]);

  const handleCancel = async (tripId) => {
    if (!confirm('Cancel this trip?')) return;
    setCancelling(tripId);
    try {
      const res = await fetch(`/api/trip/cancel/${tripId}`, {
        method: 'POST',
        credentials: 'include',
      });
      if (res.ok) {
        const cancelled = active.find((t) => t._id === tripId);
        if (cancelled) {
          setActive((p) => p.filter((t) => t._id !== tripId));
          setHistory((p) => [{ ...cancelled, status: 'cancelled' }, ...p]);
        }
      }
    } finally {
      setCancelling(null);
    }
  };

  const formatDate = (d) =>
    new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  const nightCount = (checkIn, checkOut) =>
    Math.max(1, Math.ceil((new Date(checkOut) - new Date(checkIn)) / 86400000));

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-orange-50">
        <div className="animate-spin w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  const displayed = tab === 'active' ? active : history;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-1">My Trips</h1>
          <p className="text-orange-100">Manage your upcoming stays and browse past journeys</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Upcoming',  value: active.length,  icon: '🗓️',  color: 'text-blue-600' },
            { label: 'Completed', value: history.filter((t) => t.status === 'completed').length, icon: '✅', color: 'text-green-600' },
            { label: 'Cancelled', value: history.filter((t) => t.status === 'cancelled').length, icon: '❌', color: 'text-red-500' },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl shadow-md p-4 text-center">
              <div className="text-3xl mb-1">{s.icon}</div>
              <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit mb-6">
          {['active', 'history'].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                tab === t ? 'bg-white shadow text-orange-600' : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {t === 'active' ? `Upcoming (${active.length})` : `History (${history.length})`}
            </button>
          ))}
        </div>

        {displayed.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-md">
            <div className="text-6xl mb-4">{tab === 'active' ? '🗓️' : '📋'}</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              {tab === 'active' ? 'No upcoming trips' : 'No trip history yet'}
            </h3>
            <p className="text-gray-500 mb-6">
              {tab === 'active' ? 'Book a homestay to get started' : 'Your completed trips will appear here'}
            </p>
            <Link to="/search"
              className="bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-600 transition inline-flex items-center gap-2">
              Browse Stays <FiArrowRight />
            </Link>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {displayed.map((trip) => {
                const listing = trip.listingRef || trip.offlineSnapshot || {};
                const cfg = STATUS_CONFIG[trip.status] || STATUS_CONFIG.pending;
                const StatusIcon = cfg.icon;
                const nights = nightCount(trip.checkIn, trip.checkOut);

                return (
                  <div key={trip._id} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition overflow-hidden">
                    <div className="flex flex-col sm:flex-row">
                      {/* Thumbnail */}
                      <div className="sm:w-48 h-36 sm:h-auto bg-gray-100 flex-shrink-0 overflow-hidden">
                        {listing.imageUrls?.[0] ? (
                          <img src={listing.imageUrls[0]} alt={listing.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-4xl">🏠</div>
                        )}
                      </div>

                      {/* Details */}
                      <div className="flex-1 p-5">
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                          <h3 className="font-bold text-gray-800 text-lg leading-tight">
                            {listing.name || 'Homestay'}
                          </h3>
                          <span className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${cfg.color}`}>
                            <StatusIcon size={12} /> {cfg.label}
                          </span>
                        </div>

                        {listing.address && (
                          <p className="flex items-center gap-1 text-sm text-gray-500 mb-3">
                            <FiMapPin size={12} /> {listing.address}
                          </p>
                        )}

                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                          <span className="flex items-center gap-1.5">
                            <FiCalendar size={13} className="text-orange-500" />
                            {formatDate(trip.checkIn)} → {formatDate(trip.checkOut)}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <FiClock size={13} className="text-orange-500" />
                            {nights} night{nights !== 1 ? 's' : ''}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <FiUsers size={13} className="text-orange-500" />
                            {trip.guests} guest{trip.guests !== 1 ? 's' : ''}
                          </span>
                          <span>{GROUP_ICONS[trip.pilgrimGroupType] || ''} {trip.pilgrimGroupType}</span>
                        </div>

                        <div className="flex items-center justify-between flex-wrap gap-3">
                          <span className="flex items-center gap-1 font-bold text-gray-800 text-lg">
                            <FaRupeeSign size={14} />{trip.totalPrice?.toLocaleString('en-IN')}
                            <span className="text-sm font-normal text-gray-500 ml-1">total</span>
                          </span>

                          <div className="flex gap-2">
                            {listing._id && (
                              <Link to={`/listing/${listing._id}`}
                                className="text-sm text-orange-500 border border-orange-200 px-4 py-2 rounded-xl hover:bg-orange-50 transition">
                                View Listing
                              </Link>
                            )}
                            {['pending', 'confirmed'].includes(trip.status) && (
                              <button
                                onClick={() => handleCancel(trip._id)}
                                disabled={cancelling === trip._id}
                                className="text-sm text-red-500 border border-red-200 px-4 py-2 rounded-xl hover:bg-red-50 transition disabled:opacity-60"
                              >
                                {cancelling === trip._id ? 'Cancelling…' : 'Cancel Trip'}
                              </button>
                            )}
                          </div>
                        </div>

                        {trip.notes && (
                          <p className="mt-3 text-xs text-gray-500 bg-gray-50 px-3 py-2 rounded-lg">
                            📝 {trip.notes}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}