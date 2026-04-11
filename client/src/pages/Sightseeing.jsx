import { useEffect, useState, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiMapPin, FiPlus, FiX, FiCamera, FiNavigation,
  FiEye, FiClock, FiTag, FiChevronDown, FiSearch, FiUpload,
} from 'react-icons/fi';
import { FaRupeeSign, FaCheckCircle, FaStar } from 'react-icons/fa';

const CATEGORIES = ['all', 'temple', 'ghat', 'monument', 'market', 'nature', 'museum', 'other'];
const CATEGORY_ICONS = {
  temple: '🛕', ghat: '🌊', monument: '🏛️',
  market: '🛒', nature: '🌿', museum: '🏛', other: '📍', all: '🗺️',
};
const RADIUS_OPTIONS = [2, 5, 10, 20, 50];

const haversineKm = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const BLANK_FORM = {
  name: '', description: '', latitude: '', longitude: '',
  address: '', category: 'other', entryFee: '', openHours: '',
  tags: '', imageUrls: [], videoUrls: [],
};

export default function Sightseeing() {
  const { currentUser } = useSelector((s) => s.user);

  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [geoError, setGeoError] = useState('');
  const [userLocation, setUserLocation] = useState(null);
  const [category, setCategory] = useState('all');
  const [radius, setRadius] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(BLANK_FORM);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 8;
  const imageInputRef = useRef(null);
  const videoInputRef = useRef(null);

  const fetchPlaces = useCallback(async (lat, lng, cat, rad) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ lat, lng, radius: rad, limit: 100 });
      if (cat && cat !== 'all') params.set('category', cat);
      const res = await fetch(`/api/sightseeing/nearby?${params}`);
      const data = await res.json();
      setPlaces(Array.isArray(data) ? data : []);
    } catch {
      setPlaces([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const getLocation = useCallback(() => {
    setGeoError('');
    if (!navigator.geolocation) {
      setGeoError('Geolocation not supported by your browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setUserLocation({ lat: latitude, lng: longitude });
        fetchPlaces(latitude, longitude, category, radius);
      },
      () => setGeoError('Location access denied. Enable location to see nearby places.'),
      { timeout: 10000 }
    );
  }, [category, radius, fetchPlaces]);

  useEffect(() => { getLocation(); }, []); // eslint-disable-line

  useEffect(() => {
    if (userLocation) fetchPlaces(userLocation.lat, userLocation.lng, category, radius);
  }, [category, radius]); // eslint-disable-line

  // ── Media upload (base64 → Firebase via existing pattern) ──────────────────
  const handleMediaUpload = async (e, type) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const sizeLimit = type === 'image' ? 5 * 1024 * 1024 : 50 * 1024 * 1024;
    const invalid = files.find((f) => f.size > sizeLimit);
    if (invalid) {
      setFormError(`${type === 'image' ? 'Image' : 'Video'} exceeds size limit (${type === 'image' ? '5MB' : '50MB'})`);
      return;
    }

    setUploadingMedia(true);
    try {
      const toBase64 = (file) =>
        new Promise((res, rej) => {
          const r = new FileReader();
          r.onload = () => res(r.result);
          r.onerror = rej;
          r.readAsDataURL(file);
        });

      const urls = await Promise.all(files.map(toBase64));
      if (type === 'image') {
        setForm((p) => ({ ...p, imageUrls: [...p.imageUrls, ...urls].slice(0, 6) }));
      } else {
        setForm((p) => ({ ...p, videoUrls: [...p.videoUrls, ...urls].slice(0, 2) }));
      }
    } catch {
      setFormError('Upload failed. Try again.');
    } finally {
      setUploadingMedia(false);
    }
  };

  const removeMedia = (type, idx) => {
    if (type === 'image') setForm((p) => ({ ...p, imageUrls: p.imageUrls.filter((_, i) => i !== idx) }));
    else setForm((p) => ({ ...p, videoUrls: p.videoUrls.filter((_, i) => i !== idx) }));
  };

  const handleFormChange = (e) => {
    const { id, value } = e.target;
    setForm((p) => ({ ...p, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!form.name.trim() || !form.description.trim() || !form.latitude || !form.longitude) {
      setFormError('Name, description, latitude and longitude are required.');
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        latitude: parseFloat(form.latitude),
        longitude: parseFloat(form.longitude),
        entryFee: form.entryFee ? parseFloat(form.entryFee) : 0,
        tags: form.tags ? form.tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
      };
      const res = await fetch('/api/sightseeing/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to create place');
      setShowForm(false);
      setForm(BLANK_FORM);
      if (userLocation) fetchPlaces(userLocation.lat, userLocation.lng, category, radius);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // ── Filtering + pagination ─────────────────────────────────────────────────
  const filtered = places.filter((p) =>
    !searchTerm || p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const paginated = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = paginated.length < filtered.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Nearby Sightseeing</h1>
          <p className="text-orange-100 mb-6">Discover temples, ghats, monuments and more around you</p>

          <div className="flex flex-wrap gap-3 items-center">
            <button
              onClick={getLocation}
              className="flex items-center gap-2 bg-white text-orange-600 px-4 py-2 rounded-xl font-semibold shadow hover:shadow-md transition"
            >
              <FiNavigation /> {userLocation ? 'Refresh Location' : 'Use My Location'}
            </button>

            <select
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value))}
              className="bg-white/20 backdrop-blur border border-white/30 text-white px-3 py-2 rounded-xl"
            >
              {RADIUS_OPTIONS.map((r) => (
                <option key={r} value={r} className="text-gray-800">{r} km radius</option>
              ))}
            </select>

            {currentUser && (
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-2 bg-white text-orange-600 px-4 py-2 rounded-xl font-semibold shadow hover:shadow-md transition ml-auto"
              >
                <FiPlus /> Add Local Sight
              </button>
            )}
          </div>

          {geoError && (
            <p className="mt-3 text-orange-100 bg-orange-700/40 px-4 py-2 rounded-lg text-sm">{geoError}</p>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search places…"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }}
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm"
            />
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => { setCategory(c); setPage(1); }}
                className={`px-3 py-2 rounded-xl text-sm font-medium transition capitalize ${
                  category === c
                    ? 'bg-orange-500 text-white shadow-md'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-orange-300'
                }`}
              >
                {CATEGORY_ICONS[c]} {c}
              </button>
            ))}
          </div>
        </div>

        {/* Stats bar */}
        {userLocation && !loading && (
          <p className="text-sm text-gray-500 mb-4">
            {filtered.length} place{filtered.length !== 1 ? 's' : ''} found within {radius} km of your location
          </p>
        )}

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-md animate-pulse">
                <div className="h-44 bg-gray-200 rounded-t-2xl" />
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🗺️</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No places found</h3>
            <p className="text-gray-500 mb-6">
              {!userLocation ? 'Enable location to discover nearby sights' : 'Try increasing the search radius or changing category'}
            </p>
            {currentUser && (
              <button onClick={() => setShowForm(true)} className="bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-600 transition">
                Add the First Place
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {paginated.map((place) => (
                <PlaceCard key={place._id} place={place} />
              ))}
            </div>
            {hasMore && (
              <div className="text-center mt-8">
                <button
                  onClick={() => setPage((p) => p + 1)}
                  className="bg-white text-orange-500 border border-orange-200 px-8 py-3 rounded-xl font-semibold shadow hover:shadow-md transition"
                >
                  Load More
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Add Sight Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto"
            onClick={(e) => e.target === e.currentTarget && setShowForm(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-xl my-8"
            >
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-bold text-gray-800">Add Local Sightseeing Place</h2>
                <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600 transition">
                  <FiX size={22} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {formError && (
                  <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">{formError}</div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                  <input id="name" value={form.name} onChange={handleFormChange} required
                    placeholder="e.g. Triveni Sangam Ghat"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                  <textarea id="description" value={form.description} onChange={handleFormChange} required rows={3}
                    placeholder="Brief description of this place…"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm resize-none" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Latitude *</label>
                    <input id="latitude" type="number" step="any" value={form.latitude} onChange={handleFormChange} required
                      placeholder="25.4358"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Longitude *</label>
                    <input id="longitude" type="number" step="any" value={form.longitude} onChange={handleFormChange} required
                      placeholder="81.8463"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm" />
                  </div>
                </div>

                {userLocation && (
                  <button type="button"
                    onClick={() => setForm((p) => ({ ...p, latitude: userLocation.lat.toFixed(6), longitude: userLocation.lng.toFixed(6) }))}
                    className="text-orange-500 text-xs underline"
                  >
                    Use my current location
                  </button>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <input id="address" value={form.address} onChange={handleFormChange}
                    placeholder="Full address or landmark"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <select id="category" value={form.category} onChange={handleFormChange}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm">
                      {CATEGORIES.filter((c) => c !== 'all').map((c) => (
                        <option key={c} value={c}>{CATEGORY_ICONS[c]} {c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Entry Fee (₹)</label>
                    <input id="entryFee" type="number" min="0" value={form.entryFee} onChange={handleFormChange}
                      placeholder="0 = Free"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Opening Hours</label>
                  <input id="openHours" value={form.openHours} onChange={handleFormChange}
                    placeholder="e.g. 6:00 AM – 9:00 PM"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tags (comma-separated)</label>
                  <input id="tags" value={form.tags} onChange={handleFormChange}
                    placeholder="holy, kumbh, riverside"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm" />
                </div>

                {/* Media Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Images (max 6)</label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {form.imageUrls.map((url, i) => (
                      <div key={i} className="relative w-16 h-16">
                        <img src={url} alt="" className="w-full h-full object-cover rounded-lg" />
                        <button type="button" onClick={() => removeMedia('image', i)}
                          className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">
                          ×
                        </button>
                      </div>
                    ))}
                    {form.imageUrls.length < 6 && (
                      <button type="button" onClick={() => imageInputRef.current.click()}
                        className="w-16 h-16 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400 hover:border-orange-400 transition">
                        <FiCamera size={18} />
                      </button>
                    )}
                  </div>
                  <input ref={imageInputRef} type="file" accept="image/*" multiple hidden onChange={(e) => handleMediaUpload(e, 'image')} />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Videos (max 2, up to 50MB each)</label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {form.videoUrls.map((url, i) => (
                      <div key={i} className="relative">
                        <video src={url} className="w-24 h-16 object-cover rounded-lg" />
                        <button type="button" onClick={() => removeMedia('video', i)}
                          className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">
                          ×
                        </button>
                      </div>
                    ))}
                    {form.videoUrls.length < 2 && (
                      <button type="button" onClick={() => videoInputRef.current.click()}
                        className="w-24 h-16 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400 hover:border-orange-400 transition">
                        <FiUpload size={18} />
                      </button>
                    )}
                  </div>
                  <input ref={videoInputRef} type="file" accept="video/*" multiple hidden onChange={(e) => handleMediaUpload(e, 'video')} />
                  {uploadingMedia && <p className="text-xs text-orange-500">Processing media…</p>}
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowForm(false)}
                    className="flex-1 border border-gray-200 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-50 transition">
                    Cancel
                  </button>
                  <button type="submit" disabled={submitting || uploadingMedia}
                    className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition disabled:opacity-60">
                    {submitting ? 'Submitting…' : 'Add Place'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PlaceCard({ place }) {
  const distLabel =
    place.distanceKm != null
      ? place.distanceKm < 1
        ? `${(place.distanceKm * 1000).toFixed(0)} m away`
        : `${place.distanceKm.toFixed(1)} km away`
      : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
    >
      <div className="relative h-44 bg-gray-100 overflow-hidden">
        {place.imageUrls?.length > 0 ? (
          <img
            src={place.imageUrls[0]}
            alt={place.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl">
            {CATEGORY_ICONS[place.category] || '📍'}
          </div>
        )}

        <div className="absolute top-3 left-3 flex gap-2">
          <span className="bg-white/90 backdrop-blur text-xs px-2 py-1 rounded-full capitalize font-medium text-gray-700">
            {CATEGORY_ICONS[place.category]} {place.category}
          </span>
          {place.isVerified && (
            <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
              <FaCheckCircle size={10} /> Verified
            </span>
          )}
        </div>

        {distLabel && (
          <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
            <FiMapPin size={10} /> {distLabel}
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-800 text-sm leading-tight line-clamp-1 mb-1">{place.name}</h3>
        <p className="text-xs text-gray-500 line-clamp-2 mb-3">{place.description}</p>

        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-3">
            {place.entryFee === 0 ? (
              <span className="text-green-600 font-medium">Free Entry</span>
            ) : (
              <span className="flex items-center gap-0.5">
                <FaRupeeSign size={10} />{place.entryFee}
              </span>
            )}
            {place.openHours && (
              <span className="flex items-center gap-1">
                <FiClock size={10} /> {place.openHours}
              </span>
            )}
          </div>
          <span className="flex items-center gap-1 text-gray-400">
            <FiEye size={10} /> {place.viewCount || 0}
          </span>
        </div>

        {place.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {place.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="bg-orange-50 text-orange-600 text-xs px-2 py-0.5 rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}