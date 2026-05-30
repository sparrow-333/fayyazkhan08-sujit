import { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import {
  FiPrinter, FiDownload, FiArrowLeft, FiCheckCircle, FiAlertTriangle,
  FiMapPin, FiHome, FiCalendar, FiShield,
} from 'react-icons/fi';
import {
  FaBed, FaBath, FaParking, FaCouch, FaRupeeSign,
  FaWater, FaLeaf, FaShieldAlt,
} from 'react-icons/fa';
import { MdVerified } from 'react-icons/md';

const LABEL = {
  dharamshala: 'Dharamshala', gupta: 'Gupta', tent: 'Tent / Temporary',
  guesthouse: 'Guesthouse', apartment: 'Apartment', house: 'House', hotel: 'Hotel',
};

const INR = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

export default function PropertyDocs() {
  const { listingId }                  = useParams();
  const { currentUser }                = useSelector((s) => s.user);
  const [listing, setListing]          = useState(null);
  const [ratings, setRatings]          = useState(null);
  const [loading, setLoading]          = useState(true);
  const [error, setError]              = useState('');
  const printRef                       = useRef();

  useEffect(() => {
    (async () => {
      try {
        const [lRes, rRes] = await Promise.all([
          fetch(`/api/listing/get/${listingId}`),
          fetch(`/api/rating/${listingId}`),
        ]);
        const lData = await lRes.json();
        if (lData.success === false) { setError('Listing not found'); setLoading(false); return; }

        // Only the owner or admin can view property docs
        if (currentUser?._id !== lData.userRef && currentUser?.role !== 'admin') {
          setError('You do not have permission to view this document.');
          setLoading(false);
          return;
        }

        setListing(lData);
        const rData = await rRes.json();
        setRatings(rData);
      } catch {
        setError('Failed to load property data.');
      } finally {
        setLoading(false);
      }
    })();
  }, [listingId, currentUser]);

  const handlePrint = () => window.print();

  const handleDownloadJSON = () => {
    const blob = new Blob([JSON.stringify({ listing, ratings }, null, 2)], { type: 'application/json' });
    const a    = document.createElement('a');
    a.href     = URL.createObjectURL(blob);
    a.download = `property-doc-${listingId}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-16 h-16 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin" />
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center bg-white p-10 rounded-2xl shadow-xl">
        <FiAlertTriangle className="text-5xl text-red-400 mx-auto mb-4" />
        <p className="text-gray-700 font-medium">{error}</p>
        <Link to="/profile" className="mt-6 inline-block px-6 py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600">
          Back to Profile
        </Link>
      </div>
    </div>
  );

  const l = listing;

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 print:bg-white print:p-0">
      {/* Toolbar — hidden when printing */}
      <div className="max-w-4xl mx-auto mb-6 flex flex-wrap gap-3 items-center print:hidden">
        <Link to={`/listing/${listingId}`} className="flex items-center gap-2 text-gray-600 hover:text-orange-500 transition">
          <FiArrowLeft /> Back to Listing
        </Link>
        <div className="flex-1" />
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-xl hover:bg-gray-700 transition text-sm font-medium"
        >
          <FiPrinter /> Print
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleDownloadJSON}
          className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition text-sm font-medium"
        >
          <FiDownload /> Download JSON
        </motion.button>
      </div>

      {/* Document */}
      <div
        ref={printRef}
        className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden print:shadow-none print:rounded-none"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-8 print:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-orange-200 text-xs uppercase tracking-widest mb-1">Property Documentation</p>
              <h1 className="text-2xl md:text-3xl font-bold">{l.name}</h1>
              <p className="text-orange-100 mt-1 flex items-center gap-1 text-sm">
                <FiMapPin className="flex-shrink-0" /> {l.address}
              </p>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-2xl font-bold">{INR(l.offer ? l.discountPrice : l.regularPrice)}</div>
              <div className="text-orange-200 text-sm">{l.type === 'rent' ? '/month' : 'sale price'}</div>
              {l.pricePerNight && (
                <div className="text-orange-100 text-sm mt-1">{INR(l.pricePerNight)}/night</div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            {l.authorityVerified && (
              <span className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full text-xs font-semibold">
                <MdVerified /> Authority Verified
              </span>
            )}
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold">
              {l.type === 'rent' ? 'For Rent' : 'For Sale'} · {LABEL[l.subType] || l.subType}
            </span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold capitalize">
              {l.availabilityStatus}
            </span>
          </div>
        </div>

        <div className="p-8 print:p-6 space-y-8">

          {/* Registration */}
          <section className="border border-orange-200 rounded-xl p-5 bg-orange-50">
            <h2 className="text-base font-bold text-gray-800 flex items-center gap-2 mb-4">
              <FiShield className="text-orange-500" /> Official Registration Details
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-gray-500 font-medium">Registration Number</dt>
                <dd className="text-gray-900 font-bold text-lg mt-0.5">{l.registrationNumber}</dd>
              </div>
              <div>
                <dt className="text-gray-500 font-medium">Authority Verified</dt>
                <dd className={`font-semibold mt-0.5 flex items-center gap-1 ${l.authorityVerified ? 'text-green-600' : 'text-red-500'}`}>
                  {l.authorityVerified ? <><FiCheckCircle /> Yes</> : <><FiAlertTriangle /> No</>}
                </dd>
              </div>
              <div>
                <dt className="text-gray-500 font-medium">Listing ID</dt>
                <dd className="text-gray-700 font-mono text-xs mt-0.5 break-all">{l._id}</dd>
              </div>
              <div>
                <dt className="text-gray-500 font-medium">Listed On</dt>
                <dd className="text-gray-700 mt-0.5">
                  {new Date(l.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                </dd>
              </div>
            </dl>
          </section>

          {/* Property details */}
          <section>
            <h2 className="text-base font-bold text-gray-800 flex items-center gap-2 mb-4">
              <FiHome className="text-orange-500" /> Property Details
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: FaBed,     label: 'Bedrooms',  value: l.bedrooms },
                { icon: FaBath,    label: 'Bathrooms', value: l.bathrooms },
                { icon: FaParking, label: 'Parking',   value: l.parking    ? 'Yes' : 'No' },
                { icon: FaCouch,   label: 'Furnished', value: l.furnished  ? 'Yes' : 'No' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-gray-50 rounded-xl p-4 text-center border border-gray-100">
                  <Icon className="text-orange-400 mx-auto mb-1 text-xl" />
                  <div className="font-bold text-gray-900">{value}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Pricing */}
          <section>
            <h2 className="text-base font-bold text-gray-800 flex items-center gap-2 mb-4">
              <FaRupeeSign className="text-orange-500" /> Pricing Schedule
            </h2>
            <table className="w-full text-sm border border-gray-200 rounded-xl overflow-hidden">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-4 py-2 text-gray-600 font-medium">Stay Duration</th>
                  <th className="text-right px-4 py-2 text-gray-600 font-medium">Price / Night</th>
                  <th className="text-right px-4 py-2 text-gray-600 font-medium">Discount</th>
                  <th className="text-right px-4 py-2 text-gray-600 font-medium">Total (example)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { label: '1 night',   days: 1,  disc: 0 },
                  { label: '7 nights',  days: 7,  disc: l.weeklyDiscount  || 0 },
                  { label: '30 nights', days: 30, disc: l.monthlyDiscount || 0 },
                ].map(({ label, days, disc }) => {
                  const pn = l.pricePerNight || Math.round((l.regularPrice || 0) / 30);
                  const ep = Math.round(pn * (1 - disc / 100));
                  return (
                    <tr key={label}>
                      <td className="px-4 py-2 text-gray-700">{label}</td>
                      <td className="px-4 py-2 text-right text-gray-800">{INR(ep)}</td>
                      <td className="px-4 py-2 text-right text-green-600">{disc > 0 ? `-${disc}%` : '—'}</td>
                      <td className="px-4 py-2 text-right font-semibold text-gray-900">{INR(ep * days)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>

          {/* Amenities */}
          <section>
            <h2 className="text-base font-bold text-gray-800 flex items-center gap-2 mb-4">
              <FaWater className="text-orange-500" /> Amenities & Features
            </h2>
            <div className="flex flex-wrap gap-2">
              {[
                { cond: l.nearGanga,        label: '🌊 Near Ganga' },
                { cond: l.nearTemple,       label: '🛕 Near Temple' },
                { cond: l.pureVegetarian,   label: '🌱 Pure Vegetarian' },
                { cond: l.peacefulArea,     label: '🕊️ Peaceful Area' },
                { cond: l.sharedRoomAvailable, label: '🛏️ Shared Room' },
                { cond: l.allowsSoloTravelers, label: '🧍 Solo Travelers OK' },
                { cond: l.verifiedPilgrimHost, label: '✅ Verified Host' },
                { cond: l.diningOptions?.breakfastIncluded, label: '☀️ Breakfast' },
                { cond: l.diningOptions?.lunchIncluded,     label: '🌤️ Lunch' },
                { cond: l.diningOptions?.dinnerIncluded,    label: '🌙 Dinner' },
                { cond: l.diningOptions?.allMealsIncluded,  label: '🍽️ All Meals' },
                { cond: l.transport?.parateBoat,   label: '⛵ Boat Ghat' },
                { cond: l.transport?.riksha,       label: '🛺 E-Riksha' },
                { cond: l.transport?.yatraBus,     label: '🚌 Yatra Bus' },
                { cond: l.transport?.autoRickshaw, label: '🚖 Auto' },
              ].filter(a => a.cond).map(a => (
                <span key={a.label} className="px-3 py-1.5 bg-orange-50 text-orange-700 border border-orange-200 rounded-full text-sm font-medium">
                  {a.label}
                </span>
              ))}
            </div>
          </section>

          {/* Ratings summary */}
          {ratings && ratings.count > 0 && (
            <section>
              <h2 className="text-base font-bold text-gray-800 flex items-center gap-2 mb-4">
                ⭐ Guest Ratings
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Overall',        value: ratings.average },
                  { label: 'Cleanliness',    value: ratings.cleanliness },
                  { label: 'Location',       value: ratings.location },
                  { label: 'Value for Money',value: ratings.valueForMoney },
                ].map(({ label, value }) => value && (
                  <div key={label} className="bg-gray-50 rounded-xl p-4 text-center border border-gray-100">
                    <div className="text-2xl font-bold text-orange-500">{value}</div>
                    <div className="text-xs text-gray-500 mt-1">{label}</div>
                    <div className="text-yellow-400 text-sm mt-0.5">{'★'.repeat(Math.round(value))}{'☆'.repeat(5 - Math.round(value))}</div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-3">Based on {ratings.count} verified guest review{ratings.count !== 1 ? 's' : ''}</p>
            </section>
          )}

          {/* Description */}
          <section>
            <h2 className="text-base font-bold text-gray-800 mb-3">Property Description</h2>
            <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">{l.description}</p>
          </section>

          {/* Tags */}
          {l.tags?.length > 0 && (
            <section>
              <h2 className="text-base font-bold text-gray-800 mb-3">Tags</h2>
              <div className="flex flex-wrap gap-2">
                {l.tags.map(t => (
                  <span key={t} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">#{t}</span>
                ))}
              </div>
            </section>
          )}

          {/* Footer */}
          <div className="border-t border-gray-200 pt-6 text-xs text-gray-400 text-center space-y-1">
            <p>This document is auto-generated by <strong className="text-orange-500">NestFinder</strong> for reference purposes only.</p>
            <p>Generated on {new Date().toLocaleString('en-IN')} · Listing ID: {l._id}</p>
            <p>All prices in Indian Rupees (INR). Verify details with the property owner before booking.</p>
          </div>
        </div>
      </div>

      {/* Print styles */}
      <style>{`
        @media print {
          body { background: white; }
          .print\\:hidden { display: none !important; }
          .print\\:shadow-none { box-shadow: none !important; }
          .print\\:rounded-none { border-radius: 0 !important; }
        }
      `}</style>
    </div>
  );
}