// // import { useEffect, useState } from 'react';
// // import { useNavigate, useLocation } from 'react-router-dom';
// // import ListingItem from '../components/ListingItem';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import {
// //   FiSearch, FiHome, FiFilter, FiMapPin, FiCalendar,
// //   FiDollarSign, FiChevronDown, FiChevronUp, FiX,
// //   FiSliders, FiGrid, FiList, FiArrowRight, FiUsers, FiMap,
// // } from 'react-icons/fi';
// // import { FaRupeeSign, FaCar, FaCouch, FaTag, FaLeaf, FaWater, FaShieldAlt } from 'react-icons/fa';

// // export default function Search() {
// //   const navigate = useNavigate();
// //   const location = useLocation();

// //   const defaultFilters = {
// //     searchTerm: '', type: 'all', parking: false, furnished: false,
// //     offer: false, sort: 'createdAt', order: 'desc',
// //     nearGanga: false, pureVegetarian: false, nearTemple: false,
// //     peacefulArea: false, sharedRoomAvailable: false, allowsSoloTravelers: false,
// //     authorityVerified: false, budgetCategory: 'all', availabilityStatus: 'all',
// //   };

// //   const [sidebarData, setSidebarData] = useState(defaultFilters);
// //   const [loading, setLoading] = useState(false);
// //   const [listings, setListings] = useState([]);
// //   const [showMore, setShowMore] = useState(false);
// //   const [showFilters, setShowFilters] = useState(false);
// //   const [viewMode, setViewMode] = useState('grid');
// //   const [priceRange, setPriceRange] = useState({ min: '', max: '' });
// //   const [maxDistanceFromGhat, setMaxDistanceFromGhat] = useState('');
// //   const [activeFilterTab, setActiveFilterTab] = useState('basic');

// //   useEffect(() => {
// //     const urlParams = new URLSearchParams(location.search);
// //     const fetchListings = async () => {
// //       setLoading(true);
// //       setShowMore(false);
// //       try {
// //         const res = await fetch(`/api/listing/get?${urlParams.toString()}`);
// //         const data = await res.json();
// //         setShowMore(data.length > 8);
// //         setListings(data);
// //       } catch (error) {
// //         console.error(error);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     setSidebarData({
// //       searchTerm: urlParams.get('searchTerm') || '',
// //       type: urlParams.get('type') || 'all',
// //       parking: urlParams.get('parking') === 'true',
// //       furnished: urlParams.get('furnished') === 'true',
// //       offer: urlParams.get('offer') === 'true',
// //       sort: urlParams.get('sort') || 'createdAt',
// //       order: urlParams.get('order') || 'desc',
// //       nearGanga: urlParams.get('nearGanga') === 'true',
// //       pureVegetarian: urlParams.get('pureVegetarian') === 'true',
// //       nearTemple: urlParams.get('nearTemple') === 'true',
// //       peacefulArea: urlParams.get('peacefulArea') === 'true',
// //       sharedRoomAvailable: urlParams.get('sharedRoomAvailable') === 'true',
// //       allowsSoloTravelers: urlParams.get('allowsSoloTravelers') === 'true',
// //       authorityVerified: urlParams.get('authorityVerified') === 'true',
// //       budgetCategory: urlParams.get('budgetCategory') || 'all',
// //       availabilityStatus: urlParams.get('availabilityStatus') || 'all',
// //     });
// //     setPriceRange({ min: urlParams.get('minPrice') || '', max: urlParams.get('maxPrice') || '' });
// //     setMaxDistanceFromGhat(urlParams.get('maxDistanceFromGhat') || '');
// //     fetchListings();
// //   }, [location.search]);

// //   const handleChange = (e) => {
// //     const { id, value, checked, type } = e.target;
// //     if (['all', 'rent', 'sale'].includes(id)) return setSidebarData({ ...sidebarData, type: id });
// //     if (id === 'searchTerm') return setSidebarData({ ...sidebarData, searchTerm: value });
// //     if (type === 'checkbox') return setSidebarData({ ...sidebarData, [id]: checked });
// //     if (id === 'sort_order') { const [sort, order] = value.split('_'); return setSidebarData({ ...sidebarData, sort, order }); }
// //     setSidebarData({ ...sidebarData, [id]: value });
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     const urlParams = new URLSearchParams();
// //     Object.entries(sidebarData).forEach(([k, v]) => urlParams.set(k, v));
// //     if (priceRange.min) urlParams.set('minPrice', priceRange.min);
// //     if (priceRange.max) urlParams.set('maxPrice', priceRange.max);
// //     if (maxDistanceFromGhat) urlParams.set('maxDistanceFromGhat', maxDistanceFromGhat);
// //     navigate(`/search?${urlParams.toString()}`);
// //   };

// //   const clearFilters = () => {
// //     setSidebarData(defaultFilters);
// //     setPriceRange({ min: '', max: '' });
// //     setMaxDistanceFromGhat('');
// //     navigate('/search');
// //   };

// //   const onShowMoreClick = async () => {
// //     const urlParams = new URLSearchParams(location.search);
// //     urlParams.set('startIndex', listings.length);
// //     const res = await fetch(`/api/listing/get?${urlParams.toString()}`);
// //     const data = await res.json();
// //     if (data.length < 9) setShowMore(false);
// //     setListings((prev) => [...prev, ...data]);
// //   };

// //   const getActiveFilterCount = () => {
// //     let count = 0;
// //     if (sidebarData.type !== 'all') count++;
// //     if (sidebarData.parking) count++;
// //     if (sidebarData.furnished) count++;
// //     if (sidebarData.offer) count++;
// //     if (sidebarData.searchTerm) count++;
// //     if (sidebarData.nearGanga) count++;
// //     if (sidebarData.pureVegetarian) count++;
// //     if (sidebarData.nearTemple) count++;
// //     if (sidebarData.peacefulArea) count++;
// //     if (sidebarData.sharedRoomAvailable) count++;
// //     if (sidebarData.allowsSoloTravelers) count++;
// //     if (sidebarData.authorityVerified) count++;
// //     if (sidebarData.budgetCategory !== 'all') count++;
// //     if (sidebarData.availabilityStatus !== 'all') count++;
// //     if (priceRange.min || priceRange.max) count++;
// //     if (maxDistanceFromGhat) count++;
// //     return count;
// //   };

// //   const CheckFilter = ({ id, label, icon: Icon }) => (
// //     <label className="flex items-center gap-3 cursor-pointer py-1">
// //       <input type="checkbox" id={id} checked={!!sidebarData[id]} onChange={handleChange} className="hidden" />
// //       <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors flex-shrink-0 ${sidebarData[id] ? 'bg-orange-500 border-orange-500' : 'border-gray-300'}`}>
// //         {sidebarData[id] && <div className="w-2 h-2 bg-white rounded-sm" />}
// //       </div>
// //       {Icon && <Icon className={`text-lg ${sidebarData[id] ? 'text-orange-500' : 'text-gray-400'}`} />}
// //       <span className="text-sm text-gray-700">{label}</span>
// //     </label>
// //   );

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50">
// //       <div className="fixed inset-0 overflow-hidden pointer-events-none">
// //         <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" />
// //         <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" />
// //       </div>

// //       <div className="relative z-10 max-w-7xl mx-auto px-4 py-8">
// //         <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
// //           <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
// //             Find Your Perfect <span className="text-orange-500">Stay</span>
// //           </h1>
// //           <p className="text-gray-600">Discover verified properties for Maha Kumbh 2026-27</p>
// //         </motion.div>

// //         {/* Mobile Filter Toggle */}
// //         <div className="md:hidden mb-4">
// //           <button onClick={() => setShowFilters(!showFilters)} className="w-full bg-white p-4 rounded-xl shadow-md flex items-center justify-between">
// //             <div className="flex items-center gap-2">
// //               <FiSliders className="text-orange-500" />
// //               <span className="font-semibold">Filters</span>
// //               {getActiveFilterCount() > 0 && <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full">{getActiveFilterCount()}</span>}
// //             </div>
// //             {showFilters ? <FiChevronUp /> : <FiChevronDown />}
// //           </button>
// //         </div>

// //         <div className="flex flex-col md:flex-row gap-6">
// //           {/* SIDEBAR */}
// //           <AnimatePresence mode="wait">
// //             {(showFilters || (typeof window !== 'undefined' && window.innerWidth >= 768)) && (
// //               <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="md:w-80 flex-shrink-0">
// //                 <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 border border-white/20 sticky top-24">
// //                   <div className="flex justify-between items-center mb-4">
// //                     <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2"><FiFilter className="text-orange-500" /> Filters</h2>
// //                     {getActiveFilterCount() > 0 && (
// //                       <button onClick={clearFilters} className="text-sm text-orange-500 hover:text-orange-600 flex items-center gap-1"><FiX /> Clear All</button>
// //                     )}
// //                   </div>

// //                   {/* Filter Tabs */}
// //                   <div className="flex gap-1 mb-5 bg-gray-100 p-1 rounded-lg">
// //                     {[{ id: 'basic', label: 'Basic' }, { id: 'ritual', label: '🕉 Ritual' }, { id: 'pilgrim', label: '👥 Shared' }].map(tab => (
// //                       <button key={tab.id} onClick={() => setActiveFilterTab(tab.id)} className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${activeFilterTab === tab.id ? 'bg-white shadow text-orange-500' : 'text-gray-500'}`}>{tab.label}</button>
// //                     ))}
// //                   </div>

// //                   <form onSubmit={handleSubmit} className="space-y-5">
// //                     {/* BASIC FILTERS */}
// //                     {activeFilterTab === 'basic' && (
// //                       <>
// //                         <div>
// //                           <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
// //                           <div className="relative">
// //                             <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
// //                             <input type="text" id="searchTerm" placeholder="Search location, name..." className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500" value={sidebarData.searchTerm} onChange={handleChange} />
// //                           </div>
// //                         </div>

// //                         <div>
// //                           <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
// //                           <div className="grid grid-cols-3 gap-2">
// //                             {[{ id: 'all', label: 'All', icon: FiHome }, { id: 'rent', label: 'Rent', icon: FiCalendar }, { id: 'sale', label: 'Sale', icon: FiDollarSign }].map(t => (
// //                               <label key={t.id} className={`flex flex-col items-center p-3 rounded-xl cursor-pointer transition-all ${sidebarData.type === t.id ? 'bg-orange-500 text-white' : 'bg-gray-50 text-gray-700 hover:bg-orange-100'}`}>
// //                                 <input type="checkbox" id={t.id} checked={sidebarData.type === t.id} onChange={handleChange} className="hidden" />
// //                                 <t.icon className="text-lg mb-1" />
// //                                 <span className="text-xs">{t.label}</span>
// //                               </label>
// //                             ))}
// //                           </div>
// //                         </div>

// //                         <div>
// //                           <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
// //                           <select id="availabilityStatus" value={sidebarData.availabilityStatus} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500">
// //                             <option value="all">All</option>
// //                             <option value="available">Available</option>
// //                             <option value="limited">Limited Spots</option>
// //                           </select>
// //                         </div>

// //                         <div>
// //                           <label className="block text-sm font-medium text-gray-700 mb-2">Budget Category</label>
// //                           <select id="budgetCategory" value={sidebarData.budgetCategory} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500">
// //                             <option value="all">All Budgets</option>
// //                             <option value="budget">💰 Budget</option>
// //                             <option value="mid">🏠 Mid-Range</option>
// //                             <option value="premium">⭐ Premium</option>
// //                           </select>
// //                         </div>

// //                         <div>
// //                           <label className="block text-sm font-medium text-gray-700 mb-2">Price Range (₹/month)</label>
// //                           <div className="flex gap-2">
// //                             <input type="number" id="min" placeholder="Min" value={priceRange.min} onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })} className="w-1/2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500" />
// //                             <input type="number" id="max" placeholder="Max" value={priceRange.max} onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })} className="w-1/2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500" />
// //                           </div>
// //                         </div>

// //                         <div>
// //                           <label className="block text-sm font-medium text-gray-700 mb-2">Amenities</label>
// //                           <div className="space-y-2">
// //                             <CheckFilter id="parking" label="Parking" icon={FaCar} />
// //                             <CheckFilter id="furnished" label="Furnished" icon={FaCouch} />
// //                             <CheckFilter id="offer" label="Special Offer" icon={FaTag} />
// //                           </div>
// //                         </div>

// //                         <div>
// //                           <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
// //                           <select id="sort_order" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500" onChange={handleChange} value={`${sidebarData.sort}_${sidebarData.order}`}>
// //                             <option value="createdAt_desc">Latest First</option>
// //                             <option value="createdAt_asc">Oldest First</option>
// //                             <option value="regularPrice_desc">Price: High to Low</option>
// //                             <option value="regularPrice_asc">Price: Low to High</option>
// //                           </select>
// //                         </div>
// //                       </>
// //                     )}

// //                     {/* RITUAL FILTERS */}
// //                     {activeFilterTab === 'ritual' && (
// //                       <div className="space-y-2">
// //                         <p className="text-xs text-gray-500 mb-3">Find spiritually aligned accommodations for pilgrims</p>
// //                         <CheckFilter id="nearGanga" label="Near Ganga / Sangam" icon={FaWater} />
// //                         <CheckFilter id="nearTemple" label="Near Temple / Ghat" />
// //                         <CheckFilter id="pureVegetarian" label="Pure Vegetarian Kitchen" icon={FaLeaf} />
// //                         <CheckFilter id="peacefulArea" label="Peaceful / Quiet Area" />
// //                         <CheckFilter id="authorityVerified" label="Authority Verified" icon={FaShieldAlt} />
// //                         <div className="pt-2">
// //                           <label className="block text-sm font-medium text-gray-700 mb-2">Max Distance from Ghat (km)</label>
// //                           <input type="number" min="0" step="0.1" value={maxDistanceFromGhat} onChange={(e) => setMaxDistanceFromGhat(e.target.value)} placeholder="e.g. 2" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500" />
// //                         </div>
// //                       </div>
// //                     )}

// //                     {/* SHARED PILGRIM FILTERS */}
// //                     {activeFilterTab === 'pilgrim' && (
// //                       <div className="space-y-2">
// //                         <p className="text-xs text-gray-500 mb-3">Find shared accommodations for solo or group pilgrims</p>
// //                         <CheckFilter id="sharedRoomAvailable" label="Shared Rooms Available" icon={FiUsers} />
// //                         <CheckFilter id="allowsSoloTravelers" label="Roommate Finder (Solo)" />
// //                         <div className="pt-2">
// //                           <label className="block text-sm font-medium text-gray-700 mb-2">Pilgrim Group Type</label>
// //                           <select id="pilgrimGroupType" value={sidebarData.pilgrimGroupType || 'all'} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500">
// //                             <option value="all">All Types</option>
// //                             <option value="family">👨‍👩‍👧 Family</option>
// //                             <option value="solo">🧍 Solo</option>
// //                             <option value="group">👥 Group</option>
// //                             <option value="mixed">🔀 Mixed</option>
// //                           </select>
// //                         </div>
// //                       </div>
// //                     )}

// //                     <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
// //                       <FiSearch /> Search Properties
// //                     </motion.button>
// //                   </form>
// //                 </div>
// //               </motion.div>
// //             )}
// //           </AnimatePresence>

// //           {/* RESULTS */}
// //           <div className="flex-1">
// //             <div className="bg-white/80 backdrop-blur-lg rounded-xl shadow-md p-4 mb-6 flex flex-wrap items-center justify-between gap-4">
// //               <div className="flex items-center gap-2">
// //                 <h2 className="text-lg font-semibold text-gray-800">{listings.length} Properties Found</h2>
// //                 {getActiveFilterCount() > 0 && <span className="bg-orange-100 text-orange-600 text-sm px-3 py-1 rounded-full">{getActiveFilterCount()} active filters</span>}
// //               </div>
// //               <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
// //                 <button onClick={() => setViewMode('grid')} className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm text-orange-500' : 'text-gray-500'}`}><FiGrid /></button>
// //                 <button onClick={() => setViewMode('list')} className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm text-orange-500' : 'text-gray-500'}`}><FiList /></button>
// //               </div>
// //             </div>

// //             <motion.div className={`${viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}`}>
// //               {loading ? (
// //                 Array.from({ length: 6 }).map((_, i) => (
// //                   <div key={i} className="bg-white/80 backdrop-blur-lg rounded-xl shadow-md p-4 animate-pulse">
// //                     <div className="h-48 bg-gray-200 rounded-lg mb-4" />
// //                     <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
// //                     <div className="h-4 bg-gray-200 rounded w-1/2" />
// //                   </div>
// //                 ))
// //               ) : listings.length === 0 ? (
// //                 <div className="col-span-full text-center py-12">
// //                   <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-12">
// //                     <FiHome className="text-6xl text-gray-300 mx-auto mb-4" />
// //                     <h3 className="text-2xl font-semibold text-gray-700 mb-2">No Properties Found</h3>
// //                     <p className="text-gray-500 mb-6">Try adjusting your filters or search criteria</p>
// //                     <button onClick={clearFilters} className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition inline-flex items-center gap-2">Clear All Filters</button>
// //                   </div>
// //                 </div>
// //               ) : (
// //                 listings.map((listing) => (
// //                   <motion.div key={listing._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
// //                     <ListingItem listing={listing} />
// //                   </motion.div>
// //                 ))
// //               )}
// //             </motion.div>

// //             {showMore && !loading && (
// //               <div className="text-center mt-8">
// //                 <button onClick={onShowMoreClick} className="bg-white text-orange-500 px-8 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all inline-flex items-center gap-2">
// //                   Show More Properties <FiArrowRight />
// //                 </button>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


// import { useEffect, useState } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import ListingItem from '../components/ListingItem';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   FiSearch, FiHome, FiFilter, FiCalendar, FiDollarSign,
//   FiChevronDown, FiChevronUp, FiX, FiSliders, FiGrid, FiList, FiArrowRight, FiUsers, FiMap,
// } from 'react-icons/fi';
// import { FaRupeeSign, FaCar, FaCouch, FaTag, FaLeaf, FaWater, FaShieldAlt, FaBus, FaShip, FaBiking, FaUtensils } from 'react-icons/fa';

// const SUB_TYPES = [
//   { value: 'all',         label: 'All Types' },
//   { value: 'apartment',   label: '🏢 Apartment' },
//   { value: 'house',       label: '🏠 House' },
//   { value: 'dharamshala', label: '🛕 Dharamshala' },
//   { value: 'gupta',       label: '🏘️ Gupta' },
//   { value: 'guesthouse',  label: '🛎️ Guesthouse' },
//   { value: 'tent',        label: '⛺ Tent' },
//   { value: 'hotel',       label: '🏨 Hotel' },
// ];

// const defaultFilters = {
//   searchTerm: '', type: 'all', subType: 'all',
//   parking: false, furnished: false, offer: false,
//   sort: 'createdAt', order: 'desc',
//   nearGanga: false, pureVegetarian: false, nearTemple: false, peacefulArea: false,
//   sharedRoomAvailable: false, allowsSoloTravelers: false, authorityVerified: false,
//   budgetCategory: 'all', availabilityStatus: 'all', pilgrimGroupType: 'all',
//   'transport.parateBoat': false, 'transport.riksha': false,
//   'transport.yatraBus': false,
//   'diningOptions.breakfastIncluded': false, 'diningOptions.lunchIncluded': false,
//   'diningOptions.dinnerIncluded': false, 'diningOptions.allMealsIncluded': false,
// };

// export default function Search() {
//   const navigate  = useNavigate();
//   const location  = useLocation();

//   const [sidebarData, setSidebarData] = useState(defaultFilters);
//   const [loading, setLoading]         = useState(false);
//   const [listings, setListings]       = useState([]);
//   const [showMore, setShowMore]       = useState(false);
//   const [showFilters, setShowFilters] = useState(false);
//   const [viewMode, setViewMode]       = useState('grid');
//   const [priceRange, setPriceRange]   = useState({ min: '', max: '' });
//   const [maxGhatDist, setMaxGhatDist] = useState('');
//   const [filterTab, setFilterTab]     = useState('basic');

//   // ── READ URL → state ─────────────────────────────────────────────────────────
//   useEffect(() => {
//     const p = new URLSearchParams(location.search);
//     const bool = (key) => p.get(key) === 'true';

//     setSidebarData({
//       searchTerm:       p.get('searchTerm')       || '',
//       type:             p.get('type')             || 'all',
//       subType:          p.get('subType')          || 'all',
//       parking:          bool('parking'),
//       furnished:        bool('furnished'),
//       offer:            bool('offer'),
//       sort:             p.get('sort')             || 'createdAt',
//       order:            p.get('order')            || 'desc',
//       nearGanga:        bool('nearGanga'),
//       pureVegetarian:   bool('pureVegetarian'),
//       nearTemple:       bool('nearTemple'),
//       peacefulArea:     bool('peacefulArea'),
//       sharedRoomAvailable: bool('sharedRoomAvailable'),
//       allowsSoloTravelers: bool('allowsSoloTravelers'),
//       authorityVerified:   bool('authorityVerified'),
//       budgetCategory:      p.get('budgetCategory')  || 'all',
//       availabilityStatus:  p.get('availabilityStatus') || 'all',
//       pilgrimGroupType:    p.get('pilgrimGroupType')  || 'all',
//       'transport.parateBoat': bool('transport.parateBoat'),
//       'transport.riksha':     bool('transport.riksha'),
//       'transport.yatraBus':   bool('transport.yatraBus'),
//       'diningOptions.breakfastIncluded': bool('diningOptions.breakfastIncluded'),
//       'diningOptions.lunchIncluded':     bool('diningOptions.lunchIncluded'),
//       'diningOptions.dinnerIncluded':    bool('diningOptions.dinnerIncluded'),
//       'diningOptions.allMealsIncluded':  bool('diningOptions.allMealsIncluded'),
//     });
//     setPriceRange({ min: p.get('minPrice') || '', max: p.get('maxPrice') || '' });
//     setMaxGhatDist(p.get('maxDistanceFromGhat') || '');

//     // ── FETCH ─────────────────────────────────────────────────────────────────
//     const fetchListings = async () => {
//       setLoading(true); setShowMore(false);
//       try {
//         const res  = await fetch(`/api/listing/get?${p.toString()}`);
//         const data = await res.json();
//         setShowMore(data.length > 8);
//         setListings(data);
//       } catch (e) { console.error(e); }
//       finally { setLoading(false); }
//     };
//     fetchListings();
//   }, [location.search]);

//   // ── WRITE state → URL → triggers useEffect fetch ─────────────────────────────
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const p = new URLSearchParams();
//     Object.entries(sidebarData).forEach(([k, v]) => {
//       if (v !== false && v !== '' && v !== 'all') p.set(k, v);
//     });
//     if (priceRange.min) p.set('minPrice', priceRange.min);
//     if (priceRange.max) p.set('maxPrice', priceRange.max);
//     if (maxGhatDist)   p.set('maxDistanceFromGhat', maxGhatDist);
//     navigate(`/search?${p.toString()}`);
//     setShowFilters(false);
//   };

//   const clearFilters = () => {
//     setSidebarData(defaultFilters);
//     setPriceRange({ min: '', max: '' });
//     setMaxGhatDist('');
//     navigate('/search');
//   };

//   const toggle = (key) => setSidebarData(p => ({ ...p, [key]: !p[key] }));
//   const set    = (key, val) => setSidebarData(p => ({ ...p, [key]: val }));

//   const onShowMore = async () => {
//     const p = new URLSearchParams(location.search);
//     p.set('startIndex', listings.length);
//     const res  = await fetch(`/api/listing/get?${p.toString()}`);
//     const data = await res.json();
//     if (data.length < 9) setShowMore(false);
//     setListings(prev => [...prev, ...data]);
//   };

//   const activeCount = () => {
//     let n = 0;
//     if (sidebarData.type !== 'all') n++;
//     if (sidebarData.subType !== 'all') n++;
//     if (sidebarData.budgetCategory !== 'all') n++;
//     if (sidebarData.availabilityStatus !== 'all') n++;
//     if (sidebarData.pilgrimGroupType !== 'all') n++;
//     if (priceRange.min || priceRange.max) n++;
//     if (maxGhatDist) n++;
//     ['parking','furnished','offer','nearGanga','pureVegetarian','nearTemple','peacefulArea',
//      'sharedRoomAvailable','allowsSoloTravelers','authorityVerified',
//      'transport.parateBoat','transport.riksha','transport.yatraBus',
//      'diningOptions.breakfastIncluded','diningOptions.lunchIncluded',
//      'diningOptions.dinnerIncluded','diningOptions.allMealsIncluded',
//      'searchTerm'].forEach(k => { if (sidebarData[k]) n++; });
//     return n;
//   };

//   // ── small reusable checkbox ───────────────────────────────────────────────────
//   const CheckRow = ({ fieldKey, label, icon: Icon }) => (
//     <label className="flex items-center gap-3 cursor-pointer py-1">
//       <div onClick={() => toggle(fieldKey)}
//         className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-colors ${sidebarData[fieldKey] ? 'bg-orange-500 border-orange-500' : 'border-gray-300 hover:border-orange-300'}`}>
//         {sidebarData[fieldKey] && <div className="w-2 h-2 bg-white rounded-sm" />}
//       </div>
//       {Icon && <Icon className={`text-lg flex-shrink-0 ${sidebarData[fieldKey] ? 'text-orange-500' : 'text-gray-400'}`} />}
//       <span className="text-sm text-gray-700">{label}</span>
//     </label>
//   );

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50">
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" />
//         <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" />
//       </div>

//       <div className="relative z-10 max-w-7xl mx-auto px-4 py-8">
//         <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
//           <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Find Your Perfect <span className="text-orange-500">Stay</span></h1>
//           <p className="text-gray-600 text-sm">Verified properties for Maha Kumbh 2026-27</p>
//         </motion.div>

//         {/* Mobile filter toggle */}
//         <div className="md:hidden mb-4">
//           <button onClick={() => setShowFilters(!showFilters)} className="w-full bg-white p-4 rounded-xl shadow-md flex items-center justify-between">
//             <div className="flex items-center gap-2">
//               <FiSliders className="text-orange-500" />
//               <span className="font-semibold">Filters</span>
//               {activeCount() > 0 && <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full">{activeCount()}</span>}
//             </div>
//             {showFilters ? <FiChevronUp /> : <FiChevronDown />}
//           </button>
//         </div>

//         <div className="flex flex-col md:flex-row gap-6">
//           {/* SIDEBAR */}
//           <div className={`md:w-80 flex-shrink-0 ${showFilters ? 'block' : 'hidden md:block'}`}>
//             <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl p-6 border border-white/20 sticky top-24">
//               <div className="flex justify-between items-center mb-4">
//                 <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2"><FiFilter className="text-orange-500" /> Filters</h2>
//                 {activeCount() > 0 && <button onClick={clearFilters} className="text-sm text-orange-500 hover:text-orange-600 flex items-center gap-1"><FiX /> Clear All</button>}
//               </div>

//               {/* Filter Tab bar */}
//               <div className="flex gap-1 mb-5 bg-gray-100 p-1 rounded-xl overflow-x-auto">
//                 {[
//                   { id: 'basic',    label: 'Basic' },
//                   { id: 'ritual',   label: '🕉 Ritual' },
//                   { id: 'transport',label: '🚌 Transport' },
//                   { id: 'dining',   label: '🍽 Dining' },
//                   { id: 'pilgrim',  label: '👥 Shared' },
//                 ].map(t => (
//                   <button key={t.id} type="button" onClick={() => setFilterTab(t.id)}
//                     className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${filterTab === t.id ? 'bg-white shadow text-orange-500' : 'text-gray-500 hover:text-gray-700'}`}>
//                     {t.label}
//                   </button>
//                 ))}
//               </div>

//               <form onSubmit={handleSubmit} className="space-y-5">

//                 {/* ── BASIC TAB ── */}
//                 {filterTab === 'basic' && <>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
//                     <div className="relative">
//                       <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                       <input type="text" placeholder="Name, location…" value={sidebarData.searchTerm}
//                         onChange={e => set('searchTerm', e.target.value)}
//                         className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm" />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
//                     <div className="grid grid-cols-3 gap-2">
//                       {[{ id: 'all', label: 'All', icon: FiHome }, { id: 'rent', label: 'Rent', icon: FiCalendar }, { id: 'sale', label: 'Sale', icon: FiDollarSign }].map(t => (
//                         <label key={t.id} onClick={() => set('type', t.id)}
//                           className={`flex flex-col items-center p-3 rounded-xl cursor-pointer transition-all ${sidebarData.type === t.id ? 'bg-orange-500 text-white' : 'bg-gray-50 text-gray-700 hover:bg-orange-100'}`}>
//                           <t.icon className="text-lg mb-1" /><span className="text-xs">{t.label}</span>
//                         </label>
//                       ))}
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Sub-Type</label>
//                     <select value={sidebarData.subType} onChange={e => set('subType', e.target.value)}
//                       className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm">
//                       {SUB_TYPES.map(st => <option key={st.value} value={st.value}>{st.label}</option>)}
//                     </select>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
//                     <select value={sidebarData.availabilityStatus} onChange={e => set('availabilityStatus', e.target.value)}
//                       className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm">
//                       <option value="all">All</option>
//                       <option value="available">Available</option>
//                       <option value="limited">Limited Spots</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Budget Category</label>
//                     <select value={sidebarData.budgetCategory} onChange={e => set('budgetCategory', e.target.value)}
//                       className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm">
//                       <option value="all">All Budgets</option>
//                       <option value="budget">💰 Budget</option>
//                       <option value="mid">🏠 Mid-Range</option>
//                       <option value="premium">⭐ Premium</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Price Range (₹/month)</label>
//                     <div className="flex gap-2">
//                       <input type="number" placeholder="Min" value={priceRange.min} onChange={e => setPriceRange(p => ({ ...p, min: e.target.value }))} className="w-1/2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm" />
//                       <input type="number" placeholder="Max" value={priceRange.max} onChange={e => setPriceRange(p => ({ ...p, max: e.target.value }))} className="w-1/2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm" />
//                     </div>
//                   </div>

//                   <div className="space-y-2">
//                     <label className="block text-sm font-medium text-gray-700">Amenities</label>
//                     <CheckRow fieldKey="parking"   label="Parking"       icon={FaCar} />
//                     <CheckRow fieldKey="furnished" label="Furnished"     icon={FaCouch} />
//                     <CheckRow fieldKey="offer"     label="Special Offer" icon={FaTag} />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
//                     <select value={`${sidebarData.sort}_${sidebarData.order}`}
//                       onChange={e => { const [sort, order] = e.target.value.split('_'); setSidebarData(p => ({ ...p, sort, order })); }}
//                       className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm">
//                       <option value="createdAt_desc">Latest First</option>
//                       <option value="createdAt_asc">Oldest First</option>
//                       <option value="regularPrice_desc">Price: High to Low</option>
//                       <option value="regularPrice_asc">Price: Low to High</option>
//                       <option value="accuracyScore_desc">Highest Accuracy</option>
//                     </select>
//                   </div>
//                 </>}

//                 {/* ── RITUAL TAB ── */}
//                 {filterTab === 'ritual' && (
//                   <div className="space-y-3">
//                     <p className="text-xs text-gray-500">Spiritually aligned stays for pilgrims</p>
//                     <CheckRow fieldKey="nearGanga"        label="Near Ganga / Sangam"      icon={FaWater} />
//                     <CheckRow fieldKey="nearTemple"       label="Near Temple / Ghat" />
//                     <CheckRow fieldKey="pureVegetarian"   label="Pure Vegetarian Kitchen"  icon={FaLeaf} />
//                     <CheckRow fieldKey="peacefulArea"     label="Peaceful / Quiet Area" />
//                     <CheckRow fieldKey="authorityVerified" label="Authority Verified"       icon={FaShieldAlt} />
//                     <div className="pt-1">
//                       <label className="block text-sm font-medium text-gray-700 mb-2">Max Distance from Ghat (km)</label>
//                       <input type="number" min="0" step="0.1" value={maxGhatDist} onChange={e => setMaxGhatDist(e.target.value)}
//                         placeholder="e.g. 2" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm" />
//                     </div>
//                   </div>
//                 )}

//                 {/* ── TRANSPORT TAB ── */}
//                 {filterTab === 'transport' && (
//                   <div className="space-y-3">
//                     <p className="text-xs text-gray-500">Filter by nearby transport options</p>
//                     <CheckRow fieldKey="transport.parateBoat" label="⛵ Parate / Boat Ghat"        icon={FaShip} />
//                     <CheckRow fieldKey="transport.riksha"     label="🛺 E-Riksha / Cycle Riksha"   icon={FaBiking} />
//                     <CheckRow fieldKey="transport.yatraBus"   label="🚌 Yatra / Pilgrim Bus"        icon={FaBus} />
//                   </div>
//                 )}

//                 {/* ── DINING TAB ── */}
//                 {filterTab === 'dining' && (
//                   <div className="space-y-3">
//                     <p className="text-xs text-gray-500">Filter by meals included (Dining Pattu)</p>
//                     <CheckRow fieldKey="diningOptions.breakfastIncluded" label="☀️ Breakfast Included"       icon={FaUtensils} />
//                     <CheckRow fieldKey="diningOptions.lunchIncluded"     label="🌤️ Lunch Included"           icon={FaUtensils} />
//                     <CheckRow fieldKey="diningOptions.dinnerIncluded"    label="🌙 Dinner Included"           icon={FaUtensils} />
//                     <CheckRow fieldKey="diningOptions.allMealsIncluded"  label="🍽️ All Meals (Full Board)"   icon={FaUtensils} />
//                   </div>
//                 )}

//                 {/* ── PILGRIM / SHARED TAB ── */}
//                 {filterTab === 'pilgrim' && (
//                   <div className="space-y-3">
//                     <p className="text-xs text-gray-500">Shared accommodation for solo or group pilgrims</p>
//                     <CheckRow fieldKey="sharedRoomAvailable"  label="Shared Rooms Available"   icon={FiUsers} />
//                     <CheckRow fieldKey="allowsSoloTravelers"  label="Solo Traveler / Roommate" />
//                     <div className="pt-1">
//                       <label className="block text-sm font-medium text-gray-700 mb-2">Pilgrim Group Type</label>
//                       <select value={sidebarData.pilgrimGroupType} onChange={e => set('pilgrimGroupType', e.target.value)}
//                         className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm">
//                         <option value="all">All Types</option>
//                         <option value="family">👨‍👩‍👧 Family</option>
//                         <option value="solo">🧍 Solo</option>
//                         <option value="group">👥 Group</option>
//                         <option value="mixed">🔀 Mixed</option>
//                       </select>
//                     </div>
//                   </div>
//                 )}

//                 <button type="submit"
//                   className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
//                   <FiSearch /> Search Properties
//                 </button>
//               </form>
//             </div>
//           </div>

//           {/* RESULTS */}
//           <div className="flex-1 min-w-0">
//             <div className="bg-white/80 backdrop-blur rounded-xl shadow-md p-4 mb-6 flex flex-wrap items-center justify-between gap-4">
//               <div className="flex items-center gap-2 flex-wrap">
//                 <h2 className="text-lg font-semibold text-gray-800">{listings.length} Properties Found</h2>
//                 {activeCount() > 0 && <span className="bg-orange-100 text-orange-600 text-sm px-3 py-1 rounded-full">{activeCount()} filters active</span>}
//               </div>
//               <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
//                 <button onClick={() => setViewMode('grid')} className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm text-orange-500' : 'text-gray-500'}`}><FiGrid /></button>
//                 <button onClick={() => setViewMode('list')} className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm text-orange-500' : 'text-gray-500'}`}><FiList /></button>
//               </div>
//             </div>

//             <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
//               {loading
//                 ? Array.from({ length: 6 }).map((_, i) => (
//                     <div key={i} className="bg-white/80 rounded-xl shadow-md p-4 animate-pulse">
//                       <div className="h-48 bg-gray-200 rounded-lg mb-4" />
//                       <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
//                       <div className="h-4 bg-gray-200 rounded w-1/2" />
//                     </div>
//                   ))
//                 : listings.length === 0
//                   ? (
//                     <div className="col-span-full text-center py-12">
//                       <div className="bg-white/80 rounded-2xl p-12">
//                         <FiHome className="text-6xl text-gray-300 mx-auto mb-4" />
//                         <h3 className="text-2xl font-semibold text-gray-700 mb-2">No Properties Found</h3>
//                         <p className="text-gray-500 mb-6">Try adjusting your filters</p>
//                         <button onClick={clearFilters} className="bg-orange-500 text-white px-6 py-3 rounded-xl hover:bg-orange-600 transition">Clear All Filters</button>
//                       </div>
//                     </div>
//                   )
//                   : listings.map(listing => (
//                       <motion.div key={listing._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
//                         <ListingItem listing={listing} />
//                       </motion.div>
//                     ))
//               }
//             </div>

//             {showMore && !loading && (
//               <div className="text-center mt-8">
//                 <button onClick={onShowMore} className="bg-white text-orange-500 px-8 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all inline-flex items-center gap-2">
//                   Show More <FiArrowRight />
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// import { useEffect, useState } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import ListingItem from '../components/ListingItem';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   FiSearch, FiHome, FiFilter, FiMapPin, FiCalendar,
//   FiDollarSign, FiChevronDown, FiChevronUp, FiX,
//   FiSliders, FiGrid, FiList, FiArrowRight, FiUsers, FiMap,
// } from 'react-icons/fi';
// import { FaRupeeSign, FaCar, FaCouch, FaTag, FaLeaf, FaWater, FaShieldAlt } from 'react-icons/fa';

// export default function Search() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const defaultFilters = {
//     searchTerm: '', type: 'all', parking: false, furnished: false,
//     offer: false, sort: 'createdAt', order: 'desc',
//     nearGanga: false, pureVegetarian: false, nearTemple: false,
//     peacefulArea: false, sharedRoomAvailable: false, allowsSoloTravelers: false,
//     authorityVerified: false, budgetCategory: 'all', availabilityStatus: 'all',
//   };

//   const [sidebarData, setSidebarData] = useState(defaultFilters);
//   const [loading, setLoading] = useState(false);
//   const [listings, setListings] = useState([]);
//   const [showMore, setShowMore] = useState(false);
//   const [showFilters, setShowFilters] = useState(false);
//   const [viewMode, setViewMode] = useState('grid');
//   const [priceRange, setPriceRange] = useState({ min: '', max: '' });
//   const [maxDistanceFromGhat, setMaxDistanceFromGhat] = useState('');
//   const [activeFilterTab, setActiveFilterTab] = useState('basic');

//   useEffect(() => {
//     const urlParams = new URLSearchParams(location.search);
//     const fetchListings = async () => {
//       setLoading(true);
//       setShowMore(false);
//       try {
//         const res = await fetch(`/api/listing/get?${urlParams.toString()}`);
//         const data = await res.json();
//         setShowMore(data.length > 8);
//         setListings(data);
//       } catch (error) {
//         console.error(error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     setSidebarData({
//       searchTerm: urlParams.get('searchTerm') || '',
//       type: urlParams.get('type') || 'all',
//       parking: urlParams.get('parking') === 'true',
//       furnished: urlParams.get('furnished') === 'true',
//       offer: urlParams.get('offer') === 'true',
//       sort: urlParams.get('sort') || 'createdAt',
//       order: urlParams.get('order') || 'desc',
//       nearGanga: urlParams.get('nearGanga') === 'true',
//       pureVegetarian: urlParams.get('pureVegetarian') === 'true',
//       nearTemple: urlParams.get('nearTemple') === 'true',
//       peacefulArea: urlParams.get('peacefulArea') === 'true',
//       sharedRoomAvailable: urlParams.get('sharedRoomAvailable') === 'true',
//       allowsSoloTravelers: urlParams.get('allowsSoloTravelers') === 'true',
//       authorityVerified: urlParams.get('authorityVerified') === 'true',
//       budgetCategory: urlParams.get('budgetCategory') || 'all',
//       availabilityStatus: urlParams.get('availabilityStatus') || 'all',
//     });
//     setPriceRange({ min: urlParams.get('minPrice') || '', max: urlParams.get('maxPrice') || '' });
//     setMaxDistanceFromGhat(urlParams.get('maxDistanceFromGhat') || '');
//     fetchListings();
//   }, [location.search]);

//   const handleChange = (e) => {
//     const { id, value, checked, type } = e.target;
//     if (['all', 'rent', 'sale'].includes(id)) return setSidebarData({ ...sidebarData, type: id });
//     if (id === 'searchTerm') return setSidebarData({ ...sidebarData, searchTerm: value });
//     if (type === 'checkbox') return setSidebarData({ ...sidebarData, [id]: checked });
//     if (id === 'sort_order') { const [sort, order] = value.split('_'); return setSidebarData({ ...sidebarData, sort, order }); }
//     setSidebarData({ ...sidebarData, [id]: value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const urlParams = new URLSearchParams();
//     Object.entries(sidebarData).forEach(([k, v]) => urlParams.set(k, v));
//     if (priceRange.min) urlParams.set('minPrice', priceRange.min);
//     if (priceRange.max) urlParams.set('maxPrice', priceRange.max);
//     if (maxDistanceFromGhat) urlParams.set('maxDistanceFromGhat', maxDistanceFromGhat);
//     navigate(`/search?${urlParams.toString()}`);
//   };

//   const clearFilters = () => {
//     setSidebarData(defaultFilters);
//     setPriceRange({ min: 250, max: 5000 });
//     setMaxDistanceFromGhat('');
//     navigate('/search');
//   };

//   const onShowMoreClick = async () => {
//     const urlParams = new URLSearchParams(location.search);
//     urlParams.set('startIndex', listings.length);
//     const res = await fetch(`/api/listing/get?${urlParams.toString()}`);
//     const data = await res.json();
//     if (data.length < 9) setShowMore(false);
//     setListings((prev) => [...prev, ...data]);
//   };

//   const getActiveFilterCount = () => {
//     let count = 0;
//     if (sidebarData.type !== 'all') count++;
//     if (sidebarData.parking) count++;
//     if (sidebarData.furnished) count++;
//     if (sidebarData.offer) count++;
//     if (sidebarData.searchTerm) count++;
//     if (sidebarData.nearGanga) count++;
//     if (sidebarData.pureVegetarian) count++;
//     if (sidebarData.nearTemple) count++;
//     if (sidebarData.peacefulArea) count++;
//     if (sidebarData.sharedRoomAvailable) count++;
//     if (sidebarData.allowsSoloTravelers) count++;
//     if (sidebarData.authorityVerified) count++;
//     if (sidebarData.budgetCategory !== 'all') count++;
//     if (sidebarData.availabilityStatus !== 'all') count++;
//     if (priceRange.min || priceRange.max) count++;
//     if (maxDistanceFromGhat) count++;
//     return count;
//   };

//   const CheckFilter = ({ id, label, icon: Icon }) => (
//     <label className="flex items-center gap-3 cursor-pointer py-1">
//       <input type="checkbox" id={id} checked={!!sidebarData[id]} onChange={handleChange} className="hidden" />
//       <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors flex-shrink-0 ${sidebarData[id] ? 'bg-orange-500 border-orange-500' : 'border-gray-300'}`}>
//         {sidebarData[id] && <div className="w-2 h-2 bg-white rounded-sm" />}
//       </div>
//       {Icon && <Icon className={`text-lg ${sidebarData[id] ? 'text-orange-500' : 'text-gray-400'}`} />}
//       <span className="text-sm text-gray-700">{label}</span>
//     </label>
//   );

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50">
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" />
//         <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" />
//       </div>

//       <div className="relative z-10 max-w-7xl mx-auto px-4 py-8">
//         <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
//           <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
//             Find Your Perfect <span className="text-orange-500">Stay</span>
//           </h1>
//           <p className="text-gray-600">Discover verified properties for Maha Kumbh 2026-27</p>
//         </motion.div>

//         {/* Mobile Filter Toggle */}
//         <div className="md:hidden mb-4">
//           <button onClick={() => setShowFilters(!showFilters)} className="w-full bg-white p-4 rounded-xl shadow-md flex items-center justify-between">
//             <div className="flex items-center gap-2">
//               <FiSliders className="text-orange-500" />
//               <span className="font-semibold">Filters</span>
//               {getActiveFilterCount() > 0 && <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full">{getActiveFilterCount()}</span>}
//             </div>
//             {showFilters ? <FiChevronUp /> : <FiChevronDown />}
//           </button>
//         </div>

//         <div className="flex flex-col md:flex-row gap-6">
//           {/* SIDEBAR */}
//           <AnimatePresence mode="wait">
//             {(showFilters || (typeof window !== 'undefined' && window.innerWidth >= 768)) && (
//               <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="md:w-80 flex-shrink-0">
//                 <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 border border-white/20 sticky top-24">
//                   <div className="flex justify-between items-center mb-4">
//                     <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2"><FiFilter className="text-orange-500" /> Filters</h2>
//                     {getActiveFilterCount() > 0 && (
//                       <button onClick={clearFilters} className="text-sm text-orange-500 hover:text-orange-600 flex items-center gap-1"><FiX /> Clear All</button>
//                     )}
//                   </div>

//                   {/* Filter Tabs */}
//                   <div className="flex gap-1 mb-5 bg-gray-100 p-1 rounded-lg">
//                     {[{ id: 'basic', label: 'Basic' }, { id: 'ritual', label: '🕉 Ritual' }, { id: 'pilgrim', label: '👥 Shared' }].map(tab => (
//                       <button key={tab.id} onClick={() => setActiveFilterTab(tab.id)} className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${activeFilterTab === tab.id ? 'bg-white shadow text-orange-500' : 'text-gray-500'}`}>{tab.label}</button>
//                     ))}
//                   </div>

//                   <form onSubmit={handleSubmit} className="space-y-5">
//                     {/* BASIC FILTERS */}
//                     {activeFilterTab === 'basic' && (
//                       <>
//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
//                           <div className="relative">
//                             <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                             <input type="text" id="searchTerm" placeholder="Search location, name..." className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500" value={sidebarData.searchTerm} onChange={handleChange} />
//                           </div>
//                         </div>

//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
//                           <div className="grid grid-cols-3 gap-2">
//                             {[{ id: 'all', label: 'All', icon: FiHome }, { id: 'rent', label: 'Rent', icon: FiCalendar }, { id: 'sale', label: 'Sale', icon: FiDollarSign }].map(t => (
//                               <label key={t.id} className={`flex flex-col items-center p-3 rounded-xl cursor-pointer transition-all ${sidebarData.type === t.id ? 'bg-orange-500 text-white' : 'bg-gray-50 text-gray-700 hover:bg-orange-100'}`}>
//                                 <input type="checkbox" id={t.id} checked={sidebarData.type === t.id} onChange={handleChange} className="hidden" />
//                                 <t.icon className="text-lg mb-1" />
//                                 <span className="text-xs">{t.label}</span>
//                               </label>
//                             ))}
//                           </div>
//                         </div>

//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
//                           <select id="availabilityStatus" value={sidebarData.availabilityStatus} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500">
//                             <option value="all">All</option>
//                             <option value="available">Available</option>
//                             <option value="limited">Limited Spots</option>
//                           </select>
//                         </div>

//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">Budget Category</label>
//                           <select id="budgetCategory" value={sidebarData.budgetCategory} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500">
//                             <option value="all">All Budgets</option>
//                             <option value="budget">💰 Budget</option>
//                             <option value="mid">🏠 Mid-Range</option>
//                             <option value="premium">⭐ Premium</option>
//                           </select>
//                         </div>

//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">Price Range (₹/month)</label>
//                           <div className="flex gap-2">
//                             <input type="number" id="min" placeholder="Min" value={priceRange.min} onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })} className="w-1/2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500" />
//                             <input type="number" id="max" placeholder="Max" value={priceRange.max} onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })} className="w-1/2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500" />
//                           </div>
//                         </div>

//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">Amenities</label>
//                           <div className="space-y-2">
//                             <CheckFilter id="parking" label="Parking" icon={FaCar} />
//                             <CheckFilter id="furnished" label="Furnished" icon={FaCouch} />
//                             <CheckFilter id="offer" label="Special Offer" icon={FaTag} />
//                           </div>
//                         </div>

//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
//                           <select id="sort_order" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500" onChange={handleChange} value={`${sidebarData.sort}_${sidebarData.order}`}>
//                             <option value="createdAt_desc">Latest First</option>
//                             <option value="createdAt_asc">Oldest First</option>
//                             <option value="regularPrice_desc">Price: High to Low</option>
//                             <option value="regularPrice_asc">Price: Low to High</option>
//                           </select>
//                         </div>
//                       </>
//                     )}

//                     {/* RITUAL FILTERS */}
//                     {activeFilterTab === 'ritual' && (
//                       <div className="space-y-2">
//                         <p className="text-xs text-gray-500 mb-3">Find spiritually aligned accommodations for pilgrims</p>
//                         <CheckFilter id="nearGanga" label="Near Ganga / Sangam" icon={FaWater} />
//                         <CheckFilter id="nearTemple" label="Near Temple / Ghat" />
//                         <CheckFilter id="pureVegetarian" label="Pure Vegetarian Kitchen" icon={FaLeaf} />
//                         <CheckFilter id="peacefulArea" label="Peaceful / Quiet Area" />
//                         <CheckFilter id="authorityVerified" label="Authority Verified" icon={FaShieldAlt} />
//                         <div className="pt-2">
//                           <label className="block text-sm font-medium text-gray-700 mb-2">Max Distance from Ghat (km)</label>
//                           <input type="number" min="0" step="0.1" value={maxDistanceFromGhat} onChange={(e) => setMaxDistanceFromGhat(e.target.value)} placeholder="e.g. 2" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500" />
//                         </div>
//                       </div>
//                     )}

//                     {/* SHARED PILGRIM FILTERS */}
//                     {activeFilterTab === 'pilgrim' && (
//                       <div className="space-y-2">
//                         <p className="text-xs text-gray-500 mb-3">Find shared accommodations for solo or group pilgrims</p>
//                         <CheckFilter id="sharedRoomAvailable" label="Shared Rooms Available" icon={FiUsers} />
//                         <CheckFilter id="allowsSoloTravelers" label="Roommate Finder (Solo)" />
//                         <div className="pt-2">
//                           <label className="block text-sm font-medium text-gray-700 mb-2">Pilgrim Group Type</label>
//                           <select id="pilgrimGroupType" value={sidebarData.pilgrimGroupType || 'all'} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500">
//                             <option value="all">All Types</option>
//                             <option value="family">👨‍👩‍👧 Family</option>
//                             <option value="solo">🧍 Solo</option>
//                             <option value="group">👥 Group</option>
//                             <option value="mixed">🔀 Mixed</option>
//                           </select>
//                         </div>
//                       </div>
//                     )}

//                     <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
//                       <FiSearch /> Search Properties
//                     </motion.button>
//                   </form>
//                 </div>
//               </motion.div>
//             )}
//           </AnimatePresence>

//           {/* RESULTS */}
//           <div className="flex-1">
//             <div className="bg-white/80 backdrop-blur-lg rounded-xl shadow-md p-4 mb-6 flex flex-wrap items-center justify-between gap-4">
//               <div className="flex items-center gap-2">
//                 <h2 className="text-lg font-semibold text-gray-800">{listings.length} Properties Found</h2>
//                 {getActiveFilterCount() > 0 && <span className="bg-orange-100 text-orange-600 text-sm px-3 py-1 rounded-full">{getActiveFilterCount()} active filters</span>}
//               </div>
//               <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
//                 <button onClick={() => setViewMode('grid')} className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm text-orange-500' : 'text-gray-500'}`}><FiGrid /></button>
//                 <button onClick={() => setViewMode('list')} className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm text-orange-500' : 'text-gray-500'}`}><FiList /></button>
//               </div>
//             </div>

//             <motion.div className={`${viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}`}>
//               {loading ? (
//                 Array.from({ length: 6 }).map((_, i) => (
//                   <div key={i} className="bg-white/80 backdrop-blur-lg rounded-xl shadow-md p-4 animate-pulse">
//                     <div className="h-48 bg-gray-200 rounded-lg mb-4" />
//                     <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
//                     <div className="h-4 bg-gray-200 rounded w-1/2" />
//                   </div>
//                 ))
//               ) : listings.length === 0 ? (
//                 <div className="col-span-full text-center py-12">
//                   <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-12">
//                     <FiHome className="text-6xl text-gray-300 mx-auto mb-4" />
//                     <h3 className="text-2xl font-semibold text-gray-700 mb-2">No Properties Found</h3>
//                     <p className="text-gray-500 mb-6">Try adjusting your filters or search criteria</p>
//                     <button onClick={clearFilters} className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition inline-flex items-center gap-2">Clear All Filters</button>
//                   </div>
//                 </div>
//               ) : (
//                 listings.map((listing) => (
//                   <motion.div key={listing._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
//                     <ListingItem listing={listing} />
//                   </motion.div>
//                 ))
//               )}
//             </motion.div>

//             {showMore && !loading && (
//               <div className="text-center mt-8">
//                 <button onClick={onShowMoreClick} className="bg-white text-orange-500 px-8 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all inline-flex items-center gap-2">
//                   Show More Properties <FiArrowRight />
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ListingItem from '../components/ListingItem';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiSearch, FiHome, FiFilter, FiCalendar, FiDollarSign,
  FiChevronDown, FiChevronUp, FiX, FiSliders, FiGrid, FiList, FiArrowRight, FiUsers, FiMap,
} from 'react-icons/fi';
import { FaRupeeSign, FaCar, FaCouch, FaTag, FaLeaf, FaWater, FaShieldAlt, FaBus, FaShip, FaBiking, FaUtensils } from 'react-icons/fa';
import PriceRangeSlider from '../components/PriceRangeSlider';

const SUB_TYPES = [
  { value: 'all',         label: 'All Types' },
  { value: 'home',        label: '🏡 Home' },
  { value: 'villa',       label: '🏰 Villa' },
  { value: 'flat',        label: '🏢 Flat / Apartment' },
  { value: 'hotel',       label: '🏨 Hotel' },
  { value: 'motel',       label: '🛏️ Motel' },
  { value: 'guesthouse',  label: '🛎️ Guesthouse' },
  { value: 'house',       label: '🏠 House' },
  { value: 'dharamshala', label: '🛕 Dharamshala' },
  { value: 'gupta',       label: '🏘️ Gupta' },
  { value: 'tent',        label: '⛺ Tent' },
];

const defaultFilters = {
  searchTerm: '', type: 'all', subType: 'all',
  parking: false, furnished: false, offer: false,
  sort: 'createdAt', order: 'desc',
  nearGanga: false, pureVegetarian: false, nearTemple: false, peacefulArea: false,
  sharedRoomAvailable: false, allowsSoloTravelers: false, authorityVerified: false,
  budgetCategory: 'all', availabilityStatus: 'all', pilgrimGroupType: 'all',
  'transport.parateBoat': false, 'transport.riksha': false,
  'transport.yatraBus': false,
  'diningOptions.breakfastIncluded': false, 'diningOptions.lunchIncluded': false,
  'diningOptions.dinnerIncluded': false, 'diningOptions.allMealsIncluded': false,
};

export default function Search() {
  const navigate  = useNavigate();
  const location  = useLocation();

  const [sidebarData, setSidebarData] = useState(defaultFilters);
  const [loading, setLoading]         = useState(false);
  const [listings, setListings]       = useState([]);
  const [showMore, setShowMore]       = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode]       = useState('grid');
  const [priceRange, setPriceRange]   = useState({ min: 250, max: 5000 });
  const [maxGhatDist, setMaxGhatDist] = useState('');
  const [filterTab, setFilterTab]     = useState('basic');

  // ── READ URL → state ─────────────────────────────────────────────────────────
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    const bool = (key) => p.get(key) === 'true';

    setSidebarData({
      searchTerm:       p.get('searchTerm')       || '',
      type:             p.get('type')             || 'all',
      subType:          p.get('subType')          || 'all',
      parking:          bool('parking'),
      furnished:        bool('furnished'),
      offer:            bool('offer'),
      sort:             p.get('sort')             || 'createdAt',
      order:            p.get('order')            || 'desc',
      nearGanga:        bool('nearGanga'),
      pureVegetarian:   bool('pureVegetarian'),
      nearTemple:       bool('nearTemple'),
      peacefulArea:     bool('peacefulArea'),
      sharedRoomAvailable: bool('sharedRoomAvailable'),
      allowsSoloTravelers: bool('allowsSoloTravelers'),
      authorityVerified:   bool('authorityVerified'),
      budgetCategory:      p.get('budgetCategory')  || 'all',
      availabilityStatus:  p.get('availabilityStatus') || 'all',
      pilgrimGroupType:    p.get('pilgrimGroupType')  || 'all',
      'transport.parateBoat': bool('transport.parateBoat'),
      'transport.riksha':     bool('transport.riksha'),
      'transport.yatraBus':   bool('transport.yatraBus'),
      'diningOptions.breakfastIncluded': bool('diningOptions.breakfastIncluded'),
      'diningOptions.lunchIncluded':     bool('diningOptions.lunchIncluded'),
      'diningOptions.dinnerIncluded':    bool('diningOptions.dinnerIncluded'),
      'diningOptions.allMealsIncluded':  bool('diningOptions.allMealsIncluded'),
    });
    setPriceRange({ min: parseInt(p.get('minPrice')) || 250, max: parseInt(p.get('maxPrice')) || 5000 });
    setMaxGhatDist(p.get('maxDistanceFromGhat') || '');

    // ── FETCH ─────────────────────────────────────────────────────────────────
    const fetchListings = async () => {
      setLoading(true); setShowMore(false);
      try {
        const res  = await fetch(`/api/listing/get?${p.toString()}`);
        const data = await res.json();
        setShowMore(data.length > 8);
        setListings(data);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    fetchListings();
  }, [location.search]);

  // ── WRITE state → URL → triggers useEffect fetch ─────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    Object.entries(sidebarData).forEach(([k, v]) => {
      if (v !== false && v !== '' && v !== 'all') p.set(k, v);
    });
    if (priceRange.min > 250)  p.set('minPrice', priceRange.min);
    if (priceRange.max < 5000) p.set('maxPrice', priceRange.max);
    if (maxGhatDist)   p.set('maxDistanceFromGhat', maxGhatDist);
    navigate(`/search?${p.toString()}`);
    setShowFilters(false);
  };

  const clearFilters = () => {
    setSidebarData(defaultFilters);
    setPriceRange({ min: 250, max: 5000 });
    setMaxGhatDist('');
    navigate('/search');
  };

  const toggle = (key) => setSidebarData(p => ({ ...p, [key]: !p[key] }));
  const set    = (key, val) => setSidebarData(p => ({ ...p, [key]: val }));

  const onShowMore = async () => {
    const p = new URLSearchParams(location.search);
    p.set('startIndex', listings.length);
    const res  = await fetch(`/api/listing/get?${p.toString()}`);
    const data = await res.json();
    if (data.length < 9) setShowMore(false);
    setListings(prev => [...prev, ...data]);
  };

  const activeCount = () => {
    let n = 0;
    if (sidebarData.type !== 'all') n++;
    if (sidebarData.subType !== 'all') n++;
    if (sidebarData.budgetCategory !== 'all') n++;
    if (sidebarData.availabilityStatus !== 'all') n++;
    if (sidebarData.pilgrimGroupType !== 'all') n++;
    if (priceRange.min || priceRange.max) n++;
    if (maxGhatDist) n++;
    ['parking','furnished','offer','nearGanga','pureVegetarian','nearTemple','peacefulArea',
     'sharedRoomAvailable','allowsSoloTravelers','authorityVerified',
     'transport.parateBoat','transport.riksha','transport.yatraBus',
     'diningOptions.breakfastIncluded','diningOptions.lunchIncluded',
     'diningOptions.dinnerIncluded','diningOptions.allMealsIncluded',
     'searchTerm'].forEach(k => { if (sidebarData[k]) n++; });
    return n;
  };

  // ── small reusable checkbox ───────────────────────────────────────────────────
  const CheckRow = ({ fieldKey, label, icon: Icon }) => (
    <label className="flex items-center gap-3 cursor-pointer py-1">
      <div onClick={() => toggle(fieldKey)}
        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-colors ${sidebarData[fieldKey] ? 'bg-orange-500 border-orange-500' : 'border-gray-300 hover:border-orange-300'}`}>
        {sidebarData[fieldKey] && <div className="w-2 h-2 bg-white rounded-sm" />}
      </div>
      {Icon && <Icon className={`text-lg flex-shrink-0 ${sidebarData[fieldKey] ? 'text-orange-500' : 'text-gray-400'}`} />}
      <span className="text-sm text-gray-700">{label}</span>
    </label>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Find Your Perfect <span className="text-orange-500">Stay</span></h1>
          <p className="text-gray-600 text-sm">Verified properties for Maha Kumbh 2026-27</p>
        </motion.div>

        {/* Mobile filter toggle */}
        <div className="md:hidden mb-4">
          <button onClick={() => setShowFilters(!showFilters)} className="w-full bg-white p-4 rounded-xl shadow-md flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FiSliders className="text-orange-500" />
              <span className="font-semibold">Filters</span>
              {activeCount() > 0 && <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full">{activeCount()}</span>}
            </div>
            {showFilters ? <FiChevronUp /> : <FiChevronDown />}
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* SIDEBAR */}
          <div className={`md:w-80 flex-shrink-0 ${showFilters ? 'block' : 'hidden md:block'}`}>
            <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl p-6 border border-white/20 sticky top-24">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2"><FiFilter className="text-orange-500" /> Filters</h2>
                {activeCount() > 0 && <button onClick={clearFilters} className="text-sm text-orange-500 hover:text-orange-600 flex items-center gap-1"><FiX /> Clear All</button>}
              </div>

              {/* Filter Tab bar */}
              <div className="flex gap-1 mb-5 bg-gray-100 p-1 rounded-xl overflow-x-auto">
                {[
                  { id: 'basic',    label: 'Basic' },
                  { id: 'ritual',   label: '🕉 Ritual' },
                  { id: 'transport',label: '🚌 Transport' },
                  { id: 'dining',   label: '🍽 Dining' },
                  { id: 'pilgrim',  label: '👥 Shared' },
                ].map(t => (
                  <button key={t.id} type="button" onClick={() => setFilterTab(t.id)}
                    className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${filterTab === t.id ? 'bg-white shadow text-orange-500' : 'text-gray-500 hover:text-gray-700'}`}>
                    {t.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                {/* ── BASIC TAB ── */}
                {filterTab === 'basic' && <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                    <div className="relative">
                      <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="text" placeholder="Name, location…" value={sidebarData.searchTerm}
                        onChange={e => set('searchTerm', e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[{ id: 'all', label: 'All', icon: FiHome }, { id: 'rent', label: 'Rent', icon: FiCalendar }, { id: 'sale', label: 'Sale', icon: FiDollarSign }].map(t => (
                        <label key={t.id} onClick={() => set('type', t.id)}
                          className={`flex flex-col items-center p-3 rounded-xl cursor-pointer transition-all ${sidebarData.type === t.id ? 'bg-orange-500 text-white' : 'bg-gray-50 text-gray-700 hover:bg-orange-100'}`}>
                          <t.icon className="text-lg mb-1" /><span className="text-xs">{t.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Sub-Type</label>
                    <select value={sidebarData.subType} onChange={e => set('subType', e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm">
                      {SUB_TYPES.map(st => <option key={st.value} value={st.value}>{st.label}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
                    <select value={sidebarData.availabilityStatus} onChange={e => set('availabilityStatus', e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm">
                      <option value="all">All</option>
                      <option value="available">Available</option>
                      <option value="limited">Limited Spots</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Budget Category</label>
                    <select value={sidebarData.budgetCategory} onChange={e => set('budgetCategory', e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm">
                      <option value="all">All Budgets</option>
                      <option value="budget">💰 Budget</option>
                      <option value="mid">🏠 Mid-Range</option>
                      <option value="premium">⭐ Premium</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Price Range (₹/month)</label>
                    <PriceRangeSlider
                      min={250}
                      max={5000}
                      value={priceRange}
                      onChange={setPriceRange}
                      step={50}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Amenities</label>
                    <CheckRow fieldKey="parking"   label="Parking"       icon={FaCar} />
                    <CheckRow fieldKey="furnished" label="Furnished"     icon={FaCouch} />
                    <CheckRow fieldKey="offer"     label="Special Offer" icon={FaTag} />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                    <select value={`${sidebarData.sort}_${sidebarData.order}`}
                      onChange={e => { const [sort, order] = e.target.value.split('_'); setSidebarData(p => ({ ...p, sort, order })); }}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm">
                      <option value="createdAt_desc">Latest First</option>
                      <option value="createdAt_asc">Oldest First</option>
                      <option value="regularPrice_desc">Price: High to Low</option>
                      <option value="regularPrice_asc">Price: Low to High</option>
                      <option value="accuracyScore_desc">Highest Accuracy</option>
                    </select>
                  </div>
                </>}

                {/* ── RITUAL TAB ── */}
                {filterTab === 'ritual' && (
                  <div className="space-y-3">
                    <p className="text-xs text-gray-500">Spiritually aligned stays for pilgrims</p>
                    <CheckRow fieldKey="nearGanga"        label="Near Ganga / Sangam"      icon={FaWater} />
                    <CheckRow fieldKey="nearTemple"       label="Near Temple / Ghat" />
                    <CheckRow fieldKey="pureVegetarian"   label="Pure Vegetarian Kitchen"  icon={FaLeaf} />
                    <CheckRow fieldKey="peacefulArea"     label="Peaceful / Quiet Area" />
                    <CheckRow fieldKey="authorityVerified" label="Authority Verified"       icon={FaShieldAlt} />
                    <div className="pt-1">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Max Distance from Ghat (km)</label>
                      <input type="number" min="0" step="0.1" value={maxGhatDist} onChange={e => setMaxGhatDist(e.target.value)}
                        placeholder="e.g. 2" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm" />
                    </div>
                  </div>
                )}

                {/* ── TRANSPORT TAB ── */}
                {filterTab === 'transport' && (
                  <div className="space-y-3">
                    <p className="text-xs text-gray-500">Filter by nearby transport options</p>
                    <CheckRow fieldKey="transport.parateBoat" label="⛵ Parate / Boat Ghat"        icon={FaShip} />
                    <CheckRow fieldKey="transport.riksha"     label="🛺 E-Riksha / Cycle Riksha"   icon={FaBiking} />
                    <CheckRow fieldKey="transport.yatraBus"   label="🚌 Yatra / Pilgrim Bus"        icon={FaBus} />
                  </div>
                )}

                {/* ── DINING TAB ── */}
                {filterTab === 'dining' && (
                  <div className="space-y-3">
                    <p className="text-xs text-gray-500">Filter by meals included (Dining Pattu)</p>
                    <CheckRow fieldKey="diningOptions.breakfastIncluded" label="☀️ Breakfast Included"       icon={FaUtensils} />
                    <CheckRow fieldKey="diningOptions.lunchIncluded"     label="🌤️ Lunch Included"           icon={FaUtensils} />
                    <CheckRow fieldKey="diningOptions.dinnerIncluded"    label="🌙 Dinner Included"           icon={FaUtensils} />
                    <CheckRow fieldKey="diningOptions.allMealsIncluded"  label="🍽️ All Meals (Full Board)"   icon={FaUtensils} />
                  </div>
                )}

                {/* ── PILGRIM / SHARED TAB ── */}
                {filterTab === 'pilgrim' && (
                  <div className="space-y-3">
                    <p className="text-xs text-gray-500">Shared accommodation for solo or group pilgrims</p>
                    <CheckRow fieldKey="sharedRoomAvailable"  label="Shared Rooms Available"   icon={FiUsers} />
                    <CheckRow fieldKey="allowsSoloTravelers"  label="Solo Traveler / Roommate" />
                    <div className="pt-1">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Pilgrim Group Type</label>
                      <select value={sidebarData.pilgrimGroupType} onChange={e => set('pilgrimGroupType', e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm">
                        <option value="all">All Types</option>
                        <option value="family">👨‍👩‍👧 Family</option>
                        <option value="solo">🧍 Solo</option>
                        <option value="group">👥 Group</option>
                        <option value="mixed">🔀 Mixed</option>
                      </select>
                    </div>
                  </div>
                )}

                <button type="submit"
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
                  <FiSearch /> Search Properties
                </button>
              </form>
            </div>
          </div>

          {/* RESULTS */}
          <div className="flex-1 min-w-0">
            <div className="bg-white/80 backdrop-blur rounded-xl shadow-md p-4 mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg font-semibold text-gray-800">{listings.length} Properties Found</h2>
                {activeCount() > 0 && <span className="bg-orange-100 text-orange-600 text-sm px-3 py-1 rounded-full">{activeCount()} filters active</span>}
              </div>
              <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
                <button onClick={() => setViewMode('grid')} className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm text-orange-500' : 'text-gray-500'}`}><FiGrid /></button>
                <button onClick={() => setViewMode('list')} className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm text-orange-500' : 'text-gray-500'}`}><FiList /></button>
              </div>
            </div>

            <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
              {loading
                ? Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="bg-white/80 rounded-xl shadow-md p-4 animate-pulse">
                      <div className="h-48 bg-gray-200 rounded-lg mb-4" />
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                      <div className="h-4 bg-gray-200 rounded w-1/2" />
                    </div>
                  ))
                : listings.length === 0
                  ? (
                    <div className="col-span-full text-center py-12">
                      <div className="bg-white/80 rounded-2xl p-12">
                        <FiHome className="text-6xl text-gray-300 mx-auto mb-4" />
                        <h3 className="text-2xl font-semibold text-gray-700 mb-2">No Properties Found</h3>
                        <p className="text-gray-500 mb-6">Try adjusting your filters</p>
                        <button onClick={clearFilters} className="bg-orange-500 text-white px-6 py-3 rounded-xl hover:bg-orange-600 transition">Clear All Filters</button>
                      </div>
                    </div>
                  )
                  : listings.map(listing => (
                      <motion.div key={listing._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <ListingItem listing={listing} />
                      </motion.div>
                    ))
              }
            </div>

            {showMore && !loading && (
              <div className="text-center mt-8">
                <button onClick={onShowMore} className="bg-white text-orange-500 px-8 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all inline-flex items-center gap-2">
                  Show More <FiArrowRight />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}