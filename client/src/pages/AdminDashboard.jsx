import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiUsers, FiHome, FiCheckCircle, FiShield, FiMap,
  FiTrendingUp, FiArrowRight, FiAlertCircle, FiEdit2,
} from 'react-icons/fi';
import { FaShieldAlt, FaMapMarkerAlt, FaStar } from 'react-icons/fa';

export default function AdminDashboard() {
  const { currentUser } = useSelector((s) => s.user);
  const navigate = useNavigate();

  const [stats, setStats]             = useState(null);
  const [allUsers, setAllUsers]       = useState([]);
  const [listings, setListings]       = useState([]);
  const [loadingStats, setLoadingStats] = useState(true);
  const [tab, setTab]                 = useState('overview');
  const [roleUpdate, setRoleUpdate]   = useState({ userId: '', role: '', managedZone: '' });
  const [accuracyEdit, setAccEdit]    = useState({});  // { [id]: score }
  const [msg, setMsg]                 = useState('');

  const isAdmin   = currentUser?.role === 'admin';
  const isManager = currentUser?.role === 'manager' || isAdmin;

  useEffect(() => {
    if (!isManager) { navigate('/'); return; }
    fetchStats(); fetchListings();
    if (isAdmin) fetchAllUsers();
  }, []);

  const fetchStats    = async () => { try { const r = await fetch('/api/user/admin/stats'); if (r.ok) setStats(await r.json()); } catch {} finally { setLoadingStats(false); } };
  const fetchAllUsers = async () => { try { const r = await fetch('/api/user/admin/all-users'); if (r.ok) setAllUsers(await r.json()); } catch {} };
  const fetchListings = async () => { try { const r = await fetch('/api/listing/admin/all'); if (r.ok) setListings(await r.json()); } catch {} };

  const handleVerify = async (listingId) => {
    try {
      const r = await fetch(`/api/user/manager/verify/${listingId}`, { method: 'POST' });
      const d = await r.json();
      setListings(prev => prev.map(l => l._id === listingId ? { ...l, authorityVerified: d.authorityVerified } : l));
    } catch {}
  };

  const handleRoleUpdate = async (e) => {
    e.preventDefault();
    try {
      const r = await fetch(`/api/user/role/${roleUpdate.userId}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: roleUpdate.role, managedZone: roleUpdate.managedZone }),
      });
      const d = await r.json();
      if (!r.ok) return setMsg(d.message || 'Failed');
      setMsg('Role updated successfully'); fetchAllUsers();
      setTimeout(() => setMsg(''), 3000);
    } catch { setMsg('Error updating role'); }
  };

  const handleAccuracyUpdate = async (listingId) => {
    const score = Number(accuracyEdit[listingId]);
    if (isNaN(score)) return;
    try {
      const r = await fetch(`/api/listing/admin/accuracy/${listingId}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ score }),
      });
      const d = await r.json();
      setListings(prev => prev.map(l => l._id === listingId ? { ...l, accuracyScore: d.accuracyScore } : l));
      setAccEdit(p => { const n = { ...p }; delete n[listingId]; return n; });
    } catch {}
  };

  const statCards = stats ? [
    { label: 'Total Users',     value: stats.totalUsers,      icon: FiUsers,       color: 'bg-blue-50 text-blue-600' },
    { label: 'Total Listings',  value: stats.totalListings,   icon: FiHome,        color: 'bg-orange-50 text-orange-600' },
    { label: 'Available Now',   value: stats.availableListings, icon: FiCheckCircle, color: 'bg-green-50 text-green-600' },
    { label: 'Verified',        value: stats.verifiedListings, icon: FaShieldAlt,  color: 'bg-purple-50 text-purple-600' },
    { label: 'Managers',        value: stats.managerCount,    icon: FiShield,      color: 'bg-yellow-50 text-yellow-600' },
  ] : [];

  const tabs = [
    { id: 'overview',  label: '📊 Overview',     show: isManager },
    { id: 'listings',  label: '🏠 Listings',     show: isManager },
    { id: 'map',       label: '🗺️ Map Management', show: isManager },
    { id: 'accuracy',  label: '🎯 Accuracy',     show: isManager },
    { id: 'users',     label: '👥 Users',         show: isAdmin },
    { id: 'roles',     label: '🔑 Assign Roles',  show: isAdmin },
  ].filter(t => t.show);

  // Map helpers
  const withGPS    = listings.filter(l => l.latitude && l.longitude);
  const withoutGPS = listings.filter(l => !l.latitude || !l.longitude);
  const unverified = listings.filter(l => !l.authorityVerified);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className={`px-3 py-1 rounded-full text-sm font-bold ${isAdmin ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
              {isAdmin ? '👑 Admin' : '🛡️ Manager'}
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{isAdmin ? 'Admin Dashboard' : 'Manager Dashboard'}</h1>
          </div>
          <p className="text-gray-500 text-sm">{isAdmin ? 'Full control — users, roles, listings, map, accuracy' : `Zone: ${currentUser?.managedZone || 'All'} — verify listings, manage map & accuracy`}</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${tab === t.id ? 'bg-orange-500 text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-orange-50'}`}>
              {t.label}
            </button>
          ))}
        </div>

        {/* ── OVERVIEW ── */}
        {tab === 'overview' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            {loadingStats ? (
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="bg-white rounded-2xl h-28 animate-pulse" />)}</div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {statCards.map((s, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="bg-white rounded-2xl shadow-md p-5 flex flex-col gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.color}`}><s.icon /></div>
                    <div className="text-2xl font-bold text-gray-800">{s.value}</div>
                    <div className="text-sm text-gray-500">{s.label}</div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Role flow */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><FiTrendingUp className="text-orange-500" /> Role Flow</h2>
              <div className="flex flex-wrap items-center gap-3 text-sm">
                {[
                  { label: 'User',         color: 'bg-gray-100 text-gray-700',   desc: 'Browse & book' },
                  { label: '→' },
                  { label: 'Response',     color: 'bg-blue-100 text-blue-700',   desc: 'API response' },
                  { label: '→' },
                  { label: 'Manager',      color: 'bg-yellow-100 text-yellow-700', desc: 'Verify listings' },
                  { label: '→' },
                  { label: 'Admin',        color: 'bg-red-100 text-red-700',     desc: 'Full control' },
                  { label: '→' },
                  { label: 'Feature API',  color: 'bg-purple-100 text-purple-700', desc: 'All endpoints' },
                  { label: '→' },
                  { label: 'Read Frontend',color: 'bg-green-100 text-green-700', desc: 'UI renders' },
                ].map((item, i) =>
                  item.label === '→'
                    ? <FiArrowRight key={i} className="text-gray-400" />
                    : <div key={i} className={`px-3 py-2 rounded-xl font-semibold text-center ${item.color}`}>
                        {item.label}
                        {item.desc && <div className="text-xs font-normal mt-0.5 opacity-70">{item.desc}</div>}
                      </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* ── LISTINGS ── */}
        {tab === 'listings' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <h2 className="text-lg font-bold text-gray-800">{isAdmin ? 'All Listings' : `Zone: ${currentUser?.managedZone || 'All'}`} ({listings.length})</h2>
            {listings.length === 0 && <p className="text-gray-500">No listings found.</p>}
            {listings.map(listing => (
              <div key={listing._id} className="bg-white rounded-2xl shadow-md p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-gray-800">{listing.name}</p>
                  <p className="text-sm text-gray-500">{listing.address}</p>
                  <div className="flex gap-2 mt-1 flex-wrap">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${listing.availabilityStatus === 'available' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{listing.availabilityStatus}</span>
                    {listing.authorityVerified && <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">✓ Verified</span>}
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{listing.accuracyScore ?? 0}% accuracy</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleVerify(listing._id)}
                    className={`flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${listing.authorityVerified ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-green-50 text-green-600 hover:bg-green-100'}`}>
                    <FaShieldAlt className="text-xs" />{listing.authorityVerified ? 'Unverify' : 'Verify'}
                  </button>
                  <Link to={`/listing/${listing._id}`} className="flex items-center gap-1 px-4 py-2 bg-orange-50 text-orange-600 rounded-xl text-sm font-semibold hover:bg-orange-100">
                    <FiArrowRight className="text-xs" /> View
                  </Link>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* ── MAP MANAGEMENT ── */}
        {tab === 'map' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <h2 className="text-lg font-bold text-gray-800">🗺️ Map Management</h2>

            {/* Stats row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'With GPS Coordinates', value: withGPS.length,    color: 'bg-green-50 border-green-200 text-green-700' },
                { label: 'Missing GPS',           value: withoutGPS.length, color: 'bg-red-50 border-red-200 text-red-700' },
                { label: 'Unverified Listings',   value: unverified.length, color: 'bg-yellow-50 border-yellow-200 text-yellow-700' },
              ].map((s, i) => (
                <div key={i} className={`rounded-2xl border p-5 ${s.color}`}>
                  <div className="text-3xl font-bold mb-1">{s.value}</div>
                  <div className="text-sm font-medium">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Map pins preview */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><FaMapMarkerAlt className="text-orange-500" /> Listings with GPS ({withGPS.length})</h3>
              {withGPS.length === 0 ? <p className="text-gray-500 text-sm">No listings have GPS coordinates yet.</p> : (
                <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                  {withGPS.map(l => (
                    <div key={l._id} className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
                      <div>
                        <p className="font-medium text-gray-800 text-sm">{l.name}</p>
                        <p className="text-xs text-gray-500">{l.latitude?.toFixed(4)}, {l.longitude?.toFixed(4)}</p>
                      </div>
                      <a href={`https://www.google.com/maps?q=${l.latitude},${l.longitude}`} target="_blank" rel="noreferrer"
                        className="text-xs bg-orange-500 text-white px-3 py-1.5 rounded-lg hover:bg-orange-600 transition whitespace-nowrap">
                        Open Map
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Missing GPS */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><FiAlertCircle className="text-red-500" /> Listings Missing GPS ({withoutGPS.length})</h3>
              {withoutGPS.length === 0 ? <p className="text-green-600 text-sm">✅ All listings have GPS coordinates!</p> : (
                <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                  {withoutGPS.map(l => (
                    <div key={l._id} className="flex items-center justify-between p-3 bg-red-50 rounded-xl">
                      <div>
                        <p className="font-medium text-gray-800 text-sm">{l.name}</p>
                        <p className="text-xs text-gray-500">{l.address}</p>
                      </div>
                      <Link to={`/update-listing/${l._id}`} className="text-xs bg-orange-500 text-white px-3 py-1.5 rounded-lg hover:bg-orange-600 transition flex items-center gap-1">
                        <FiEdit2 className="text-xs" /> Add GPS
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sub-type distribution */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="font-bold text-gray-800 mb-4">Property Sub-Type Distribution</h3>
              {(() => {
                const counts = {};
                listings.forEach(l => { counts[l.subType || 'apartment'] = (counts[l.subType || 'apartment'] || 0) + 1; });
                return Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([type, count]) => {
                  const pct = Math.round((count / listings.length) * 100);
                  const labels = { dharamshala: '🛕', gupta: '🏘️', tent: '⛺', guesthouse: '🛎️', apartment: '🏢', house: '🏠', hotel: '🏨' };
                  return (
                    <div key={type} className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">{labels[type] || ''} {type}</span>
                        <span className="text-gray-500">{count} ({pct}%)</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-orange-500 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                });
              })()}
            </div>
          </motion.div>
        )}

        {/* ── ACCURACY ── */}
        {tab === 'accuracy' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <h2 className="text-lg font-bold text-gray-800">🎯 Listing Accuracy Scores</h2>
            <p className="text-sm text-gray-500">Accuracy is auto-computed from filled fields. Managers can override it manually.</p>
            {listings.sort((a, b) => (a.accuracyScore || 0) - (b.accuracyScore || 0)).map(l => {
              const score = l.accuracyScore || 0;
              const color = score >= 80 ? 'bg-green-500' : score >= 50 ? 'bg-yellow-400' : 'bg-red-400';
              return (
                <div key={l._id} className="bg-white rounded-2xl shadow-md p-5">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
                    <div>
                      <p className="font-semibold text-gray-800">{l.name}</p>
                      <p className="text-xs text-gray-500">{l.address}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="number" min="0" max="100" placeholder={score}
                        value={accuracyEdit[l._id] ?? ''}
                        onChange={e => setAccEdit(p => ({ ...p, [l._id]: e.target.value }))}
                        className="w-20 px-3 py-1.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
                      <button onClick={() => handleAccuracyUpdate(l._id)} disabled={accuracyEdit[l._id] === undefined || accuracyEdit[l._id] === ''}
                        className="px-3 py-1.5 bg-orange-500 text-white rounded-xl text-sm font-semibold hover:bg-orange-600 disabled:opacity-40 flex items-center gap-1">
                        <FiEdit2 className="text-xs" /> Set
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${score}%` }} />
                    </div>
                    <span className="text-sm font-bold text-gray-700 w-12 text-right">{score}%</span>
                  </div>
                  {score < 60 && (
                    <p className="text-xs text-red-500 mt-2 flex items-center gap-1">
                      <FiAlertCircle /> Low accuracy — consider adding GPS, images, or transport details
                    </p>
                  )}
                </div>
              );
            })}
          </motion.div>
        )}

        {/* ── ALL USERS ── */}
        {tab === 'users' && isAdmin && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            <h2 className="text-lg font-bold text-gray-800">All Users ({allUsers.length})</h2>
            <div className="bg-white rounded-2xl shadow-md overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>{['Avatar', 'Username', 'Email', 'Role', 'Zone', 'Joined'].map(h => <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {allUsers.map(u => (
                    <tr key={u._id} className="border-t border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-3"><img src={u.avatar} alt="" className="w-8 h-8 rounded-full object-cover" /></td>
                      <td className="px-4 py-3 font-medium text-gray-800">{u.username}</td>
                      <td className="px-4 py-3 text-gray-500">{u.email}</td>
                      <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${u.role === 'admin' ? 'bg-red-100 text-red-700' : u.role === 'manager' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600'}`}>{u.role}</span></td>
                      <td className="px-4 py-3 text-gray-500">{u.managedZone || '—'}</td>
                      <td className="px-4 py-3 text-gray-400">{new Date(u.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* ── ASSIGN ROLES ── */}
        {tab === 'roles' && isAdmin && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-lg">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Assign / Change Role</h2>
            <form onSubmit={handleRoleUpdate} className="bg-white rounded-2xl shadow-md p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">User ID</label>
                <input type="text" placeholder="MongoDB user _id" value={roleUpdate.userId} onChange={e => setRoleUpdate({ ...roleUpdate, userId: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                <select value={roleUpdate.role} onChange={e => setRoleUpdate({ ...roleUpdate, role: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500" required>
                  <option value="">Select role</option>
                  <option value="user">User</option>
                  <option value="manager">Manager</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              {roleUpdate.role === 'manager' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Managed Zone</label>
                  <input type="text" placeholder="e.g. Sangam, Prayagraj" value={roleUpdate.managedZone} onChange={e => setRoleUpdate({ ...roleUpdate, managedZone: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500" />
                </div>
              )}
              <button type="submit" className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all">Update Role</button>
              {msg && <p className={`text-sm text-center ${msg.includes('Error') || msg.includes('Failed') ? 'text-red-600' : 'text-green-600'}`}>{msg}</p>}
            </form>
            <div className="mt-6 bg-orange-50 rounded-2xl p-4 border border-orange-100">
              <h3 className="font-semibold text-orange-700 mb-2">Role Permissions</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li><span className="font-semibold text-gray-800">User:</span> Browse, book, create/update own listings</li>
                <li><span className="font-semibold text-yellow-700">Manager:</span> Verify listings, map management, accuracy scores for their zone</li>
                <li><span className="font-semibold text-red-700">Admin:</span> All above + manage users, assign roles, full stats</li>
              </ul>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}