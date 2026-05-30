// import { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import SwiperCore from 'swiper';
// import { useSelector } from 'react-redux';
// import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
// import 'swiper/css/bundle';
// import 'swiper/css/effect-fade';
// import {
//   FaBath, FaBed, FaChair, FaMapMarkerAlt, FaParking, FaShare,
//   FaHeart, FaRegHeart, FaShieldAlt, FaCheckCircle, FaPhone,
//   FaEnvelope, FaWhatsapp, FaLeaf, FaWater, FaUsers,
// } from 'react-icons/fa';
// import { MdVerified, MdSpa } from 'react-icons/md';
// import {
//   FiHome, FiMapPin, FiChevronLeft, FiChevronRight,
//   FiClock, FiAward, FiDownload, FiWifi, FiUsers, FiTag,
// } from 'react-icons/fi';
// import { motion, AnimatePresence } from 'framer-motion';
// import Contact from '../components/Contact';

// export default function Listing() {
//   SwiperCore.use([Navigation, Pagination, Autoplay, EffectFade]);
//   const [listing, setListing] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(false);
//   const [copied, setCopied] = useState(false);
//   const [contact, setContact] = useState(false);
//   const [liked, setLiked] = useState(false);
//   const [activeImageIndex, setActiveImageIndex] = useState(0);
//   const [showFullDescription, setShowFullDescription] = useState(false);
//   const [offlineDownloaded, setOfflineDownloaded] = useState(false);
//   const [downloading, setDownloading] = useState(false);

//   const params = useParams();
//   const { currentUser } = useSelector((state) => state.user);

//   useEffect(() => {
//     const fetchListing = async () => {
//       try {
//         setLoading(true);
//         const res = await fetch(`/api/listing/get/${params.listingId}`);
//         const data = await res.json();
//         if (data.success === false) { setError(true); setLoading(false); return; }
//         setListing(data);
//         setLoading(false);
//         setError(false);
//       } catch (error) {
//         setError(true);
//         setLoading(false);
//       }
//     };
//     fetchListing();
//     window.scrollTo(0, 0);
//   }, [params.listingId]);

//   const handleOfflineDownload = async () => {
//     setDownloading(true);
//     try {
//       // Fetch minimal offline data from dedicated endpoint
//       const res = await fetch(`/api/listing/offline/${params.listingId}`);
//       const data = await res.json();
//       // Save to localStorage as offline cache
//       const offlineCache = JSON.parse(localStorage.getItem('nestfinder_offline') || '{}');
//       offlineCache[params.listingId] = { ...data, savedAt: new Date().toISOString() };
//       localStorage.setItem('nestfinder_offline', JSON.stringify(offlineCache));

//       // Also trigger a blob download so user has a JSON file
//       const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
//       const url = URL.createObjectURL(blob);
//       const a = document.createElement('a');
//       a.href = url;
//       a.download = `nestfinder-${data.name?.replace(/\s+/g, '-') || params.listingId}.json`;
//       a.click();
//       URL.revokeObjectURL(url);

//       setOfflineDownloaded(true);
//       setTimeout(() => setOfflineDownloaded(false), 4000);
//     } catch (e) {
//       console.error('Offline download failed', e);
//     } finally {
//       setDownloading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-20 h-20 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin mx-auto"></div>
//           <div className="mt-4 text-gray-600 font-medium">Loading property details...</div>
//         </div>
//       </div>
//     );
//   }

//   if (error || !listing) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
//         <div className="text-center bg-white p-12 rounded-2xl shadow-xl">
//           <div className="text-6xl mb-4">🏠</div>
//           <h2 className="text-2xl font-bold text-gray-800 mb-2">Property Not Found</h2>
//           <a href="/" className="inline-flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-xl hover:bg-orange-600 transition-colors">
//             <FiChevronLeft /> Back to Home
//           </a>
//         </div>
//       </div>
//     );
//   }

//   const formatPrice = (price) =>
//     new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

//   const statusColor = { available: 'bg-green-100 text-green-700', limited: 'bg-yellow-100 text-yellow-700', booked: 'bg-red-100 text-red-700' };
//   const statusLabel = { available: '✅ Available', limited: '⚠️ Limited Spots', booked: '❌ Fully Booked' };

//   // Compute effective price based on stay
//   const effectivePrice = listing.offer ? listing.discountPrice : listing.regularPrice;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
//       {/* Hero Image Gallery */}
//       <div className="relative h-[70vh] group">
//         <Swiper
//           navigation={{ prevEl: '.swiper-button-prev', nextEl: '.swiper-button-next' }}
//           pagination={{ clickable: true, dynamicBullets: true }}
//           autoplay={{ delay: 5000, disableOnInteraction: false }}
//           effect="fade"
//           fadeEffect={{ crossFade: true }}
//           modules={[Navigation, Pagination, Autoplay, EffectFade]}
//           className="h-full"
//           onSlideChange={(s) => setActiveImageIndex(s.activeIndex)}
//         >
//           {listing.imageUrls.map((url, i) => (
//             <SwiperSlide key={url}>
//               <div className="h-full w-full bg-cover bg-center relative" style={{ backgroundImage: `url(${url})` }}>
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>

//         <button className="swiper-button-prev absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all opacity-0 group-hover:opacity-100">
//           <FiChevronLeft className="text-2xl text-gray-800" />
//         </button>
//         <button className="swiper-button-next absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all opacity-0 group-hover:opacity-100">
//           <FiChevronRight className="text-2xl text-gray-800" />
//         </button>
//         <div className="absolute bottom-6 left-6 z-20 bg-black/50 backdrop-blur text-white px-4 py-2 rounded-full text-sm">{activeImageIndex + 1} / {listing.imageUrls.length}</div>

//         {/* Actions */}
//         <div className="absolute top-6 right-6 z-20 flex gap-3">
//           <button onClick={() => setLiked(!liked)} className="w-12 h-12 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all">
//             {liked ? <FaHeart className="text-red-500 text-xl" /> : <FaRegHeart className="text-gray-600 text-xl" />}
//           </button>
//           <button onClick={() => { navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 2000); }} className="w-12 h-12 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all relative">
//             <FaShare className="text-gray-600 text-xl" />
//             <AnimatePresence>{copied && <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute -bottom-12 right-0 bg-gray-800 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap">Link copied!</motion.div>}</AnimatePresence>
//           </button>
//         </div>

//         {/* Type Badge */}
//         <div className="absolute bottom-6 right-6 z-20 flex flex-col items-end gap-2">
//           <span className={`px-6 py-3 rounded-full text-white font-semibold shadow-lg ${listing.type === 'rent' ? 'bg-blue-600' : 'bg-green-600'}`}>
//             {listing.type === 'rent' ? 'For Rent' : 'For Sale'}
//           </span>
//           {listing.availabilityStatus && (
//             <span className={`px-4 py-2 rounded-full text-sm font-semibold ${statusColor[listing.availabilityStatus]}`}>
//               {statusLabel[listing.availabilityStatus]}
//             </span>
//           )}
//         </div>

//         {/* Trust Badges */}
//         <div className="absolute top-6 left-6 z-20 flex flex-col gap-2">
//           {listing.authorityVerified && (
//             <span className="flex items-center gap-1 bg-blue-600 text-white px-3 py-1.5 rounded-full text-sm font-semibold">
//               <MdVerified /> Authority Verified
//             </span>
//           )}
//           {listing.verifiedPilgrimHost && (
//             <span className="flex items-center gap-1 bg-purple-600 text-white px-3 py-1.5 rounded-full text-sm font-semibold">
//               <FaShieldAlt className="text-xs" /> Verified Host
//             </span>
//           )}
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-4 py-12">
//         <div className="grid lg:grid-cols-3 gap-8">
//           {/* Left Column */}
//           <div className="lg:col-span-2 space-y-8">

//             {/* Header */}
//             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-xl p-8">
//               <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
//                 <div>
//                   <h1 className="text-3xl md:text-4xl font-bold text-gray-800">{listing.name}</h1>
//                   {listing.registrationNumber && (
//                     <p className="text-xs text-gray-500 mt-1">Reg: {listing.registrationNumber}</p>
//                   )}
//                 </div>
//                 <div className="text-right">
//                   <div className="text-3xl font-bold text-orange-500">
//                     {formatPrice(effectivePrice)}
//                     {listing.type === 'rent' && <span className="text-lg text-gray-500">/month</span>}
//                   </div>
//                   {listing.offer && <div className="text-sm text-gray-500 line-through">{formatPrice(listing.regularPrice)}</div>}
//                   {listing.pricePerNight && <div className="text-sm text-gray-600 mt-1">{formatPrice(listing.pricePerNight)}/night</div>}
//                 </div>
//               </div>

//               <div className="flex items-center gap-2 text-gray-600 mb-4">
//                 <FaMapMarkerAlt className="text-orange-500" />
//                 <span>{listing.address}</span>
//                 {listing.distanceFromGhat && (
//                   <span className="ml-2 text-sm text-cyan-600 flex items-center gap-1">
//                     <FaWater className="text-xs" /> {listing.distanceFromGhat} km from ghat
//                   </span>
//                 )}
//               </div>

//               {/* Quick Feature Chips */}
//               <div className="flex flex-wrap gap-2 mb-4">
//                 {listing.nearGanga && <span className="flex items-center gap-1 bg-cyan-50 text-cyan-700 px-3 py-1 rounded-full text-sm"><FaWater className="text-xs" /> Near Ganga</span>}
//                 {listing.nearTemple && <span className="flex items-center gap-1 bg-orange-50 text-orange-700 px-3 py-1 rounded-full text-sm">🕌 Near Temple</span>}
//                 {listing.pureVegetarian && <span className="flex items-center gap-1 bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm"><FaLeaf className="text-xs" /> Pure Veg</span>}
//                 {listing.peacefulArea && <span className="flex items-center gap-1 bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm">🧘 Peaceful Area</span>}
//                 {listing.sharedRoomAvailable && <span className="flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm"><FiUsers className="text-xs" /> Shared Room</span>}
//                 {listing.allowsSoloTravelers && <span className="bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full text-sm">🧍 Solo OK</span>}
//                 {listing.budgetCategory && <span className="bg-gray-50 text-gray-700 px-3 py-1 rounded-full text-sm capitalize">{listing.budgetCategory === 'budget' ? '💰' : listing.budgetCategory === 'premium' ? '⭐' : '🏠'} {listing.budgetCategory}</span>}
//               </div>

//               {/* Key Features Grid */}
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-gray-100">
//                 <div className="text-center">
//                   <div className="bg-orange-50 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2"><FaBed className="text-orange-500 text-xl" /></div>
//                   <div className="font-semibold text-gray-800">{listing.bedrooms}</div>
//                   <div className="text-sm text-gray-500">Bedrooms</div>
//                 </div>
//                 <div className="text-center">
//                   <div className="bg-orange-50 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2"><FaBath className="text-orange-500 text-xl" /></div>
//                   <div className="font-semibold text-gray-800">{listing.bathrooms}</div>
//                   <div className="text-sm text-gray-500">Bathrooms</div>
//                 </div>
//                 {listing.sharedRoomAvailable && listing.availableBeds && (
//                   <div className="text-center">
//                     <div className="bg-orange-50 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2"><FiUsers className="text-orange-500 text-xl" /></div>
//                     <div className="font-semibold text-gray-800">{listing.availableBeds}/{listing.totalBeds}</div>
//                     <div className="text-sm text-gray-500">Beds Open</div>
//                   </div>
//                 )}
//                 <div className="text-center">
//                   <div className="bg-orange-50 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2"><FiHome className="text-orange-500 text-xl" /></div>
//                   <div className="font-semibold text-gray-800 capitalize">{listing.pilgrimGroupType || 'Mixed'}</div>
//                   <div className="text-sm text-gray-500">Group Type</div>
//                 </div>
//               </div>

//               {/* Description */}
//               <div className="mt-6">
//                 <h2 className="text-xl font-semibold text-gray-800 mb-4">About this property</h2>
//                 <p className={`text-gray-600 leading-relaxed ${!showFullDescription && 'line-clamp-3'}`}>{listing.description}</p>
//                 {listing.description.length > 200 && (
//                   <button onClick={() => setShowFullDescription(!showFullDescription)} className="text-orange-500 font-semibold mt-2 hover:text-orange-600">
//                     {showFullDescription ? 'Show less' : 'Read more'}
//                   </button>
//                 )}
//               </div>

//               {/* Tags */}
//               {listing.tags && listing.tags.length > 0 && (
//                 <div className="mt-4 flex flex-wrap gap-2">
//                   {listing.tags.map(tag => <span key={tag} className="bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-sm">#{tag}</span>)}
//                 </div>
//               )}
//             </motion.div>

//             {/* Budget Optimizer Info */}
//             {(listing.weeklyDiscount > 0 || listing.monthlyDiscount > 0) && (
//               <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-white rounded-2xl shadow-xl p-8">
//                 <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
//                   💰 Dynamic Budget Optimizer
//                 </h2>
//                 <p className="text-sm text-gray-500 mb-4">Save more with longer stays – staywise pricing:</p>
//                 <div className="grid md:grid-cols-3 gap-4">
//                   <div className="p-4 bg-gray-50 rounded-xl text-center">
//                     <div className="text-xs text-gray-500 mb-1">Regular / Monthly</div>
//                     <div className="text-xl font-bold text-gray-800">{formatPrice(listing.regularPrice)}</div>
//                   </div>
//                   {listing.weeklyDiscount > 0 && (
//                     <div className="p-4 bg-green-50 border-2 border-green-200 rounded-xl text-center">
//                       <div className="text-xs text-green-600 mb-1">7+ Day Stay ({listing.weeklyDiscount}% off)</div>
//                       <div className="text-xl font-bold text-green-700">{formatPrice(Math.round(listing.regularPrice * (1 - listing.weeklyDiscount / 100)))}</div>
//                     </div>
//                   )}
//                   {listing.monthlyDiscount > 0 && (
//                     <div className="p-4 bg-orange-50 border-2 border-orange-200 rounded-xl text-center">
//                       <div className="text-xs text-orange-600 mb-1">30+ Day Stay ({listing.monthlyDiscount}% off)</div>
//                       <div className="text-xl font-bold text-orange-600">{formatPrice(Math.round(listing.regularPrice * (1 - listing.monthlyDiscount / 100)))}</div>
//                     </div>
//                   )}
//                 </div>
//               </motion.div>
//             )}

//             {/* Amenities */}
//             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl shadow-xl p-8">
//               <h2 className="text-xl font-semibold text-gray-800 mb-6">Amenities & Features</h2>
//               <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//                 {[
//                   { label: `Parking ${listing.parking ? 'Available' : 'N/A'}`, icon: FaParking, active: listing.parking },
//                   { label: listing.furnished ? 'Furnished' : 'Unfurnished', icon: FaChair, active: listing.furnished },
//                   { label: 'Security System', icon: FaShieldAlt, active: true },
//                   { label: '24/7 Maintenance', icon: FiClock, active: true },
//                   { label: 'Premium Location', icon: FiAward, active: true },
//                   { label: 'Verified Property', icon: FaCheckCircle, active: listing.authorityVerified },
//                   { label: listing.nearGanga ? 'Near Ganga ✓' : 'Near Ganga ✗', icon: FaWater, active: listing.nearGanga },
//                   { label: listing.nearTemple ? 'Near Temple ✓' : 'Near Temple ✗', active: listing.nearTemple },
//                   { label: listing.pureVegetarian ? 'Pure Veg Kitchen' : 'Non-veg Allowed', icon: FaLeaf, active: listing.pureVegetarian },
//                 ].map((item, i) => (
//                   <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
//                     {item.icon && <item.icon className={item.active ? 'text-green-500' : 'text-gray-400'} />}
//                     <span className={item.active ? 'text-gray-700 text-sm' : 'text-gray-400 text-sm'}>{item.label}</span>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>

//             {/* Location */}
//             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl shadow-xl p-8">
//               <h2 className="text-xl font-semibold text-gray-800 mb-4">Location</h2>
//               {listing.latitude && listing.longitude ? (
//                 <div className="bg-orange-50 rounded-xl p-4 flex items-center justify-between gap-4">
//                   <div>
//                     <p className="font-medium text-gray-800">GPS Coordinates Available</p>
//                     <p className="text-sm text-gray-500">{listing.latitude.toFixed(4)}, {listing.longitude.toFixed(4)}</p>
//                     <p className="text-sm text-gray-600 mt-1">{listing.address}</p>
//                   </div>
//                   <a
//                     href={`https://www.google.com/maps?q=${listing.latitude},${listing.longitude}`}
//                     target="_blank"
//                     rel="noreferrer"
//                     className="px-4 py-2 bg-orange-500 text-white rounded-xl text-sm font-semibold hover:bg-orange-600 transition whitespace-nowrap"
//                   >
//                     Open Maps
//                   </a>
//                 </div>
//               ) : (
//                 <div className="bg-gray-200 h-48 rounded-xl flex items-center justify-center">
//                   <div className="text-center">
//                     <FiMapPin className="text-4xl text-gray-400 mx-auto mb-2" />
//                     <p className="text-gray-600 text-sm">{listing.address}</p>
//                   </div>
//                 </div>
//               )}
//             </motion.div>
//           </div>

//           {/* Right Column */}
//           <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
//             <div className="sticky top-24 space-y-6">

//               {/* Contact Card */}
//               <div className="bg-white rounded-2xl shadow-xl p-6">
//                 <h3 className="text-lg font-semibold text-gray-800 mb-4">Interested in this property?</h3>
//                 {currentUser && listing.userRef !== currentUser._id && !contact && (
//                   <button onClick={() => setContact(true)} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 rounded-xl font-semibold hover:from-orange-600 hover:to-orange-700 transition-all mb-3">
//                     Contact Landlord
//                   </button>
//                 )}
//                 {contact && <Contact listing={listing} />}
//                 <div className="grid grid-cols-3 gap-2 mt-4">
//                   <button className="p-3 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"><FaPhone className="text-blue-600 mx-auto" /></button>
//                   <button className="p-3 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"><FaWhatsapp className="text-green-600 mx-auto" /></button>
//                   <button className="p-3 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors"><FaEnvelope className="text-purple-600 mx-auto" /></button>
//                 </div>
//               </div>

//               {/* Offline Download Card */}
//               <div className="bg-white rounded-2xl shadow-xl p-6">
//                 <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
//                   <FiWifi className="text-orange-500" /> Offline Access
//                 </h3>
//                 <p className="text-sm text-gray-500 mb-4">Download this listing's details & map for use without internet during Kumbh Mela.</p>
//                 <button
//                   onClick={handleOfflineDownload}
//                   disabled={downloading}
//                   className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${offlineDownloaded ? 'bg-green-500 text-white' : 'bg-orange-50 text-orange-600 hover:bg-orange-100 border-2 border-orange-200'}`}
//                 >
//                   {downloading ? (
//                     <><div className="w-4 h-4 border-2 border-orange-400 border-t-transparent rounded-full animate-spin" /> Downloading...</>
//                   ) : offlineDownloaded ? (
//                     <><FaCheckCircle /> Saved for Offline!</>
//                   ) : (
//                     <><FiDownload /> Save for Offline</>
//                   )}
//                 </button>
//                 {!listing.latitude && (
//                   <p className="text-xs text-gray-400 mt-2 text-center">Note: GPS map not available for this listing</p>
//                 )}
//               </div>

//               {/* Shared Pilgrim Card */}
//               {listing.sharedRoomAvailable && (
//                 <div className="bg-white rounded-2xl shadow-xl p-6">
//                   <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
//                     <FiUsers className="text-purple-500" /> Shared Pilgrim Booking
//                   </h3>
//                   <div className="space-y-2">
//                     <div className="flex justify-between text-sm">
//                       <span className="text-gray-500">Total Beds</span>
//                       <span className="font-semibold text-gray-800">{listing.totalBeds || 'N/A'}</span>
//                     </div>
//                     <div className="flex justify-between text-sm">
//                       <span className="text-gray-500">Available Beds</span>
//                       <span className={`font-semibold ${listing.availableBeds > 0 ? 'text-green-600' : 'text-red-500'}`}>{listing.availableBeds ?? 'N/A'}</span>
//                     </div>
//                     <div className="flex justify-between text-sm">
//                       <span className="text-gray-500">Group Type</span>
//                       <span className="font-semibold text-gray-800 capitalize">{listing.pilgrimGroupType}</span>
//                     </div>
//                     {listing.allowsSoloTravelers && (
//                       <div className="mt-3 p-3 bg-yellow-50 rounded-lg text-sm text-yellow-700">
//                         🧍 Solo travelers welcome — roommate matching available
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               )}

//               {/* Property Highlights */}
//               <div className="bg-white rounded-2xl shadow-xl p-6">
//                 <h3 className="text-lg font-semibold text-gray-800 mb-4">Property Highlights</h3>
//                 <ul className="space-y-3">
//                   {listing.authorityVerified && <li className="flex items-center gap-3 text-gray-600"><FaCheckCircle className="text-green-500 flex-shrink-0" /><span>Authority Verified Property</span></li>}
//                   {listing.nearGanga && <li className="flex items-center gap-3 text-gray-600"><FaWater className="text-cyan-500 flex-shrink-0" /><span>Near Ganga / Sangam</span></li>}
//                   {listing.pureVegetarian && <li className="flex items-center gap-3 text-gray-600"><FaLeaf className="text-green-500 flex-shrink-0" /><span>Pure Vegetarian Kitchen</span></li>}
//                   {listing.peacefulArea && <li className="flex items-center gap-3 text-gray-600"><span className="flex-shrink-0">🧘</span><span>Peaceful, Quiet Area</span></li>}
//                   <li className="flex items-center gap-3 text-gray-600"><FaCheckCircle className="text-green-500 flex-shrink-0" /><span>Well-maintained property</span></li>
//                   <li className="flex items-center gap-3 text-gray-600"><FaCheckCircle className="text-green-500 flex-shrink-0" /><span>24/7 Support</span></li>
//                 </ul>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import SwiperCore from 'swiper';
import { useSelector } from 'react-redux';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css/bundle';
import 'swiper/css/effect-fade';
import {
  FaBath, FaBed, FaChair, FaMapMarkerAlt, FaParking, FaShare,
  FaHeart, FaRegHeart, FaShieldAlt, FaCheckCircle, FaPhone,
  FaEnvelope, FaWhatsapp, FaLeaf, FaWater, FaBus, FaShip, FaBiking, FaCar, FaUtensils,
  FaStar, FaRegStar, FaStarHalfAlt,
} from 'react-icons/fa';
import { MdVerified } from 'react-icons/md';
import {
  FiHome, FiMapPin, FiChevronLeft, FiChevronRight,
  FiClock, FiAward, FiDownload, FiWifi, FiUsers, FiAlertTriangle,
  FiFileText, FiTrash2, FiEdit2,
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import Contact from '../components/Contact';
import KumbhCountdown from '../components/KumbhCountdown';
import Chatbot from '../components/Chatbot';

const SUB_TYPE_LABEL = {
  dharamshala: '🛕 Dharamshala', gupta: '🏘️ Gupta', tent: '⛺ Tent / Temporary',
  guesthouse: '🛎️ Guesthouse', apartment: '🏢 Apartment', house: '🏠 House', hotel: '🏨 Hotel',
};

const ACCURACY_COLOR = (s) => {
  if (s >= 80) return 'text-green-600 bg-green-50 border-green-200';
  if (s >= 50) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
  return 'text-red-600 bg-red-50 border-red-200';
};

export default function Listing() {
  SwiperCore.use([Navigation, Pagination, Autoplay, EffectFade]);
  const [listing, setListing]       = useState(null);
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState(false);
  const [copied, setCopied]         = useState(false);
  const [contact, setContact]       = useState(false);
  const [liked, setLiked]           = useState(false);
  const [activeImg, setActiveImg]   = useState(0);
  const [showFull, setShowFull]     = useState(false);
  const [offlineDone, setOffDone]   = useState(false);
  const [downloading, setDl]        = useState(false);

  // ── Ratings state ──────────────────────────────────────────────────────────
  const [ratingsData, setRatingsData]   = useState({ ratings: [], average: 0, count: 0 });
  const [ratingForm, setRatingForm]     = useState({ rating: 5, comment: '', cleanliness: '', location: '', valueForMoney: '' });
  const [ratingLoading, setRatLoading]  = useState(false);
  const [ratingError, setRatError]      = useState('');
  const [ratingSuccess, setRatSuccess]  = useState('');
  const [showRatingForm, setShowRF]     = useState(false);

  const params = useParams();
  const { currentUser } = useSelector((s) => s.user);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/listing/get/${params.listingId}`);
        const data = await res.json();
        if (data.success === false) { setError(true); setLoading(false); return; }
        setListing(data); setLoading(false); setError(false);
      } catch { setError(true); setLoading(false); }
    })();
    window.scrollTo(0, 0);
  }, [params.listingId]);

  // Fetch ratings whenever listingId changes
  useEffect(() => {
    fetchRatings();
  }, [params.listingId]);

  const fetchRatings = async () => {
    try {
      const res = await fetch(`/api/rating/${params.listingId}`);
      const data = await res.json();
      if (!data.message) setRatingsData(data);
    } catch { /* non-critical */ }
  };

  const handleSubmitRating = async (e) => {
    e.preventDefault();
    if (!currentUser) return setRatError('Please sign in to leave a review.');
    setRatLoading(true); setRatError(''); setRatSuccess('');
    try {
      const res = await fetch(`/api/rating/${params.listingId}`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({
          rating:        ratingForm.rating,
          comment:       ratingForm.comment,
          cleanliness:   ratingForm.cleanliness   || undefined,
          location:      ratingForm.location      || undefined,
          valueForMoney: ratingForm.valueForMoney || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) { setRatError(data.message || 'Failed to submit review'); return; }
      setRatSuccess('Review submitted! Thank you.');
      setShowRF(false);
      setRatingForm({ rating: 5, comment: '', cleanliness: '', location: '', valueForMoney: '' });
      fetchRatings();
    } catch { setRatError('Something went wrong. Please try again.'); }
    finally  { setRatLoading(false); }
  };

  const handleDeleteRating = async (listingId) => {
    if (!window.confirm('Delete your review?')) return;
    try {
      await fetch(`/api/rating/${listingId}`, { method: 'DELETE' });
      fetchRatings();
    } catch { /* ignore */ }
  };

  const handleOfflineDownload = async () => {
    setDl(true);
    try {
      const res  = await fetch(`/api/listing/offline/${params.listingId}`);
      const data = await res.json();
      const offlineCache = JSON.parse(localStorage.getItem('nestfinder_offline') || '{}');
      offlineCache[params.listingId] = { ...data, savedAt: new Date().toISOString() };
      localStorage.setItem('nestfinder_offline', JSON.stringify(offlineCache));
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url  = URL.createObjectURL(blob);
      const a    = document.createElement('a');
      a.href = url; a.download = `nestfinder-${data.name?.replace(/\s+/g, '-') || params.listingId}.json`;
      a.click(); URL.revokeObjectURL(url);
      setOffDone(true); setTimeout(() => setOffDone(false), 4000);
    } catch (e) { console.error(e); } finally { setDl(false); }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="w-20 h-20 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin mx-auto" />
        <div className="mt-4 text-gray-600 font-medium">Loading property details…</div>
      </div>
    </div>
  );

  if (error || !listing) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center bg-white p-12 rounded-2xl shadow-xl">
        <div className="text-6xl mb-4">🏠</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Property Not Found</h2>
        <a href="/" className="inline-flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-xl hover:bg-orange-600">
          <FiChevronLeft /> Back to Home
        </a>
      </div>
    </div>
  );

  const formatPrice = (p) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(p);

  const statusColor = { available: 'bg-green-100 text-green-700', limited: 'bg-yellow-100 text-yellow-700', booked: 'bg-red-100 text-red-700' };
  const statusLabel = { available: '✅ Available', limited: '⚠️ Limited Spots', booked: '❌ Fully Booked' };
  const effectivePrice = listing.offer ? listing.discountPrice : listing.regularPrice;

  const transportList = [
    { key: 'parateBoat',   icon: FaShip,   label: 'Parate / Boat Ghat' },
    { key: 'riksha',       icon: FaBiking, label: 'E-Riksha / Cycle Riksha' },
    { key: 'yatraBus',     icon: FaBus,    label: 'Yatra / Pilgrim Bus' },
    { key: 'autoRickshaw', icon: FaCar,    label: 'Auto Rickshaw' },
  ].filter(t => listing.transport?.[t.key]);

  const diningList = [
    { key: 'allMealsIncluded',  label: '🍽️ All Meals (Full Board)' },
    { key: 'breakfastIncluded', label: '☀️ Breakfast Included' },
    { key: 'lunchIncluded',     label: '🌤️ Lunch Included' },
    { key: 'dinnerIncluded',    label: '🌙 Dinner Included' },
  ].filter(d => listing.diningOptions?.[d.key]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Hero Gallery */}
      <div className="relative h-[70vh] group">
        <Swiper
          navigation={{ prevEl: '.btn-prev', nextEl: '.btn-next' }}
          pagination={{ clickable: true, dynamicBullets: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          effect="fade" fadeEffect={{ crossFade: true }}
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          className="h-full"
          onSlideChange={s => setActiveImg(s.activeIndex)}
        >
          {listing.imageUrls.map((url) => (
            <SwiperSlide key={url}>
              <div className="h-full w-full bg-cover bg-center relative" style={{ backgroundImage: `url(${url})` }}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <button className="btn-prev absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all opacity-0 group-hover:opacity-100"><FiChevronLeft className="text-2xl text-gray-800" /></button>
        <button className="btn-next absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all opacity-0 group-hover:opacity-100"><FiChevronRight className="text-2xl text-gray-800" /></button>
        <div className="absolute bottom-6 left-6 z-20 bg-black/50 backdrop-blur text-white px-4 py-2 rounded-full text-sm">{activeImg + 1} / {listing.imageUrls.length}</div>

        {/* Actions */}
        <div className="absolute top-6 right-6 z-20 flex gap-3">
          <button onClick={() => setLiked(!liked)} className="w-12 h-12 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all">
            {liked ? <FaHeart className="text-red-500 text-xl" /> : <FaRegHeart className="text-gray-600 text-xl" />}
          </button>
          <button onClick={() => { navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 2000); }} className="w-12 h-12 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all relative">
            <FaShare className="text-gray-600 text-xl" />
            <AnimatePresence>{copied && <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute -bottom-12 right-0 bg-gray-800 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap">Link copied!</motion.div>}</AnimatePresence>
          </button>
        </div>

        {/* Type + status */}
        <div className="absolute bottom-6 right-6 z-20 flex flex-col items-end gap-2">
          <span className={`px-5 py-2 rounded-full text-white font-semibold shadow-lg ${listing.type === 'rent' ? 'bg-blue-600' : 'bg-green-600'}`}>
            {listing.type === 'rent' ? 'For Rent' : 'For Sale'}
          </span>
          {listing.subType && <span className="px-4 py-1.5 rounded-full bg-white/90 text-gray-800 text-sm font-semibold shadow">{SUB_TYPE_LABEL[listing.subType] || listing.subType}</span>}
          {listing.availabilityStatus && <span className={`px-4 py-2 rounded-full text-sm font-semibold ${statusColor[listing.availabilityStatus]}`}>{statusLabel[listing.availabilityStatus]}</span>}
        </div>

        {/* Trust badges */}
        <div className="absolute top-6 left-6 z-20 flex flex-col gap-2">
          {listing.authorityVerified && <span className="flex items-center gap-1 bg-blue-600 text-white px-3 py-1.5 rounded-full text-sm font-semibold"><MdVerified /> Authority Verified</span>}
          {listing.verifiedPilgrimHost && <span className="flex items-center gap-1 bg-purple-600 text-white px-3 py-1.5 rounded-full text-sm font-semibold"><FaShieldAlt className="text-xs" /> Verified Host</span>}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">

          {/* LEFT */}
          <div className="lg:col-span-2 space-y-8">

            {/* Header card */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-800">{listing.name}</h1>
                  {listing.registrationNumber && <p className="text-xs text-gray-500 mt-1">Reg: {listing.registrationNumber}</p>}
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-orange-500">
                    {formatPrice(effectivePrice)}
                    {listing.type === 'rent' && <span className="text-lg text-gray-500">/month</span>}
                  </div>
                  {listing.offer && <div className="text-sm text-gray-500 line-through">{formatPrice(listing.regularPrice)}</div>}
                  {listing.pricePerNight && <div className="text-sm text-gray-600 mt-1">{formatPrice(listing.pricePerNight)}/night</div>}
                </div>
              </div>

              <div className="flex items-center gap-2 text-gray-600 mb-4 flex-wrap">
                <FaMapMarkerAlt className="text-orange-500" />
                <span>{listing.address}</span>
                {listing.distanceFromGhat && <span className="text-sm text-cyan-600 flex items-center gap-1"><FaWater className="text-xs" />{listing.distanceFromGhat} km from ghat</span>}
              </div>

              {/* Accuracy score */}
              {listing.accuracyScore > 0 && (
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold mb-4 ${ACCURACY_COLOR(listing.accuracyScore)}`}>
                  <FiAward /> Listing Accuracy: {listing.accuracyScore}%
                  {listing.accuracyScore < 60 && <span className="text-xs opacity-70">— some info may be missing</span>}
                </div>
              )}

              {/* Feature chips */}
              <div className="flex flex-wrap gap-2 mb-4">
                {listing.nearGanga       && <span className="flex items-center gap-1 bg-cyan-50 text-cyan-700 px-3 py-1 rounded-full text-sm"><FaWater className="text-xs" /> Near Ganga</span>}
                {listing.nearTemple      && <span className="bg-orange-50 text-orange-700 px-3 py-1 rounded-full text-sm">🕌 Near Temple</span>}
                {listing.pureVegetarian  && <span className="flex items-center gap-1 bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm"><FaLeaf className="text-xs" /> Pure Veg</span>}
                {listing.peacefulArea    && <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm">🧘 Peaceful</span>}
                {listing.sharedRoomAvailable && <span className="flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm"><FiUsers className="text-xs" /> Shared Room</span>}
                {listing.allowsSoloTravelers && <span className="bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full text-sm">🧍 Solo OK</span>}
              </div>

              {/* Key stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-gray-100">
                {[
                  { icon: FaBed,   val: listing.bedrooms,  label: 'Bedrooms' },
                  { icon: FaBath,  val: listing.bathrooms, label: 'Bathrooms' },
                  { icon: FiHome,  val: SUB_TYPE_LABEL[listing.subType]?.split(' ')[1] || 'Property', label: 'Type' },
                  { icon: FiUsers, val: listing.pilgrimGroupType || 'Mixed', label: 'Group Type', capitalize: true },
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <div className="bg-orange-50 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2"><s.icon className="text-orange-500 text-xl" /></div>
                    <div className={`font-semibold text-gray-800 ${s.capitalize ? 'capitalize' : ''}`}>{s.val}</div>
                    <div className="text-sm text-gray-500">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="mt-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">About this property</h2>
                <p className={`text-gray-600 leading-relaxed ${!showFull && 'line-clamp-3'}`}>{listing.description}</p>
                {listing.description.length > 200 && (
                  <button onClick={() => setShowFull(!showFull)} className="text-orange-500 font-semibold mt-2 hover:text-orange-600">{showFull ? 'Show less' : 'Read more'}</button>
                )}
              </div>

              {listing.tags?.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {listing.tags.map(tag => <span key={tag} className="bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-sm">#{tag}</span>)}
                </div>
              )}
            </motion.div>

            {/* Dining Pattu */}
            {diningList.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <FaUtensils className="text-orange-500" /> Dining Pattern (Dining Pattu)
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  {diningList.map(d => (
                    <div key={d.key} className="bg-yellow-50 border border-yellow-100 rounded-xl p-3 text-sm font-medium text-yellow-800">{d.label}</div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Transport Nearby */}
            {transportList.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <FaBus className="text-orange-500" /> Transport Nearby
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  {transportList.map(t => (
                    <div key={t.key} className="flex items-center gap-3 bg-blue-50 border border-blue-100 rounded-xl p-3">
                      <t.icon className="text-blue-500 text-lg flex-shrink-0" />
                      <span className="text-sm font-medium text-blue-800">{t.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Budget Optimizer */}
            {(listing.weeklyDiscount > 0 || listing.monthlyDiscount > 0) && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">💰 Dynamic Budget Optimizer</h2>
                <p className="text-sm text-gray-500 mb-4">Save more with longer stays — staywise pricing:</p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-gray-50 rounded-xl text-center">
                    <div className="text-xs text-gray-500 mb-1">Regular / Monthly</div>
                    <div className="text-xl font-bold text-gray-800">{formatPrice(listing.regularPrice)}</div>
                  </div>
                  {listing.weeklyDiscount > 0 && (
                    <div className="p-4 bg-green-50 border-2 border-green-200 rounded-xl text-center">
                      <div className="text-xs text-green-600 mb-1">7+ Days ({listing.weeklyDiscount}% off)</div>
                      <div className="text-xl font-bold text-green-700">{formatPrice(Math.round(listing.regularPrice * (1 - listing.weeklyDiscount / 100)))}</div>
                    </div>
                  )}
                  {listing.monthlyDiscount > 0 && (
                    <div className="p-4 bg-orange-50 border-2 border-orange-200 rounded-xl text-center">
                      <div className="text-xs text-orange-600 mb-1">30+ Days ({listing.monthlyDiscount}% off)</div>
                      <div className="text-xl font-bold text-orange-600">{formatPrice(Math.round(listing.regularPrice * (1 - listing.monthlyDiscount / 100)))}</div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Amenities */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Amenities & Features</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { label: listing.parking   ? 'Parking Available' : 'No Parking',       icon: FaParking,     active: listing.parking },
                  { label: listing.furnished  ? 'Furnished'         : 'Unfurnished',       icon: FaChair,       active: listing.furnished },
                  { label: 'Verified Property',                                             icon: FaCheckCircle, active: listing.authorityVerified },
                  { label: listing.nearGanga  ? 'Near Ganga ✓'      : 'Near Ganga ✗',     icon: FaWater,       active: listing.nearGanga },
                  { label: listing.pureVegetarian ? 'Pure Veg Kitchen' : 'Non-veg Allowed', icon: FaLeaf,      active: listing.pureVegetarian },
                  { label: listing.peacefulArea   ? 'Peaceful Area ✓'  : 'Busy Area',     active: listing.peacefulArea },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    {item.icon && <item.icon className={item.active ? 'text-green-500' : 'text-gray-400'} />}
                    <span className={`text-sm ${item.active ? 'text-gray-700' : 'text-gray-400'}`}>{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Location */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Location</h2>
              {listing.latitude && listing.longitude ? (
                <div className="bg-orange-50 rounded-xl p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-gray-800">GPS Coordinates Available</p>
                    <p className="text-sm text-gray-500">{listing.latitude.toFixed(4)}, {listing.longitude.toFixed(4)}</p>
                    <p className="text-sm text-gray-600 mt-1">{listing.address}</p>
                  </div>
                  <a href={`https://www.google.com/maps?q=${listing.latitude},${listing.longitude}`} target="_blank" rel="noreferrer"
                    className="px-4 py-2 bg-orange-500 text-white rounded-xl text-sm font-semibold hover:bg-orange-600 transition whitespace-nowrap">
                    Open Maps
                  </a>
                </div>
              ) : (
                <div className="bg-gray-200 h-36 rounded-xl flex items-center justify-center">
                  <div className="text-center"><FiMapPin className="text-4xl text-gray-400 mx-auto mb-2" /><p className="text-gray-600 text-sm">{listing.address}</p></div>
                </div>
              )}
            </motion.div>
          </div>

          {/* RIGHT */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">

              {/* Kumbh Countdown */}
              <KumbhCountdown />

              {/* Urgency strip if limited */}
              {listing.availabilityStatus === 'limited' && (
                <div className="bg-yellow-50 border border-yellow-300 rounded-2xl p-4 flex items-center gap-3">
                  <FiAlertTriangle className="text-yellow-500 text-xl flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-yellow-800 text-sm">Limited Availability!</p>
                    <p className="text-xs text-yellow-700">Only a few spots left. Book before the next Shahi Snan.</p>
                  </div>
                </div>
              )}

              {/* Contact Card */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Interested in this property?</h3>
                {currentUser && listing.userRef !== currentUser._id && !contact && (
                  <button onClick={() => setContact(true)} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 rounded-xl font-semibold hover:from-orange-600 hover:to-orange-700 transition-all mb-3">
                    Contact Landlord
                  </button>
                )}
                {contact && <Contact listing={listing} />}
                <div className="grid grid-cols-3 gap-2 mt-4">
                  <button className="p-3 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"><FaPhone className="text-blue-600 mx-auto" /></button>
                  <button className="p-3 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"><FaWhatsapp className="text-green-600 mx-auto" /></button>
                  <button className="p-3 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors"><FaEnvelope className="text-purple-600 mx-auto" /></button>
                </div>
              </div>

              {/* Property Documentation link — owner only */}
              {currentUser && listing.userRef === currentUser._id && (
                <Link
                  to={`/property-docs/${listing._id}`}
                  className="flex items-center gap-3 bg-white rounded-2xl shadow-xl p-5 hover:shadow-2xl transition-shadow group"
                >
                  <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center flex-shrink-0 group-hover:bg-orange-200 transition">
                    <FiFileText className="text-orange-500 text-lg" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">Property Documentation</p>
                    <p className="text-xs text-gray-500 mt-0.5">View / print / download official docs</p>
                  </div>
                </Link>
              )}

              {/* Offline Download */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
                  <FiWifi className="text-orange-500" /> Offline Access
                </h3>
                <p className="text-sm text-gray-500 mb-4">Download listing details &amp; map for use without internet during Kumbh.</p>
                <button onClick={handleOfflineDownload} disabled={downloading}
                  className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${offlineDone ? 'bg-green-500 text-white' : 'bg-orange-50 text-orange-600 hover:bg-orange-100 border-2 border-orange-200'}`}>
                  {downloading ? <><div className="w-4 h-4 border-2 border-orange-400 border-t-transparent rounded-full animate-spin" />Downloading…</> : offlineDone ? <><FaCheckCircle />Saved!</> : <><FiDownload />Save for Offline</>}
                </button>
              </div>

              {/* Shared Pilgrim */}
              {listing.sharedRoomAvailable && (
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2"><FiUsers className="text-purple-500" /> Shared Pilgrim Booking</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm"><span className="text-gray-500">Total Beds</span><span className="font-semibold text-gray-800">{listing.totalBeds || 'N/A'}</span></div>
                    <div className="flex justify-between text-sm"><span className="text-gray-500">Available Beds</span><span className={`font-semibold ${listing.availableBeds > 0 ? 'text-green-600' : 'text-red-500'}`}>{listing.availableBeds ?? 'N/A'}</span></div>
                    <div className="flex justify-between text-sm"><span className="text-gray-500">Group Type</span><span className="font-semibold text-gray-800 capitalize">{listing.pilgrimGroupType}</span></div>
                    {listing.allowsSoloTravelers && <div className="mt-3 p-3 bg-yellow-50 rounded-lg text-sm text-yellow-700">🧍 Solo travelers welcome</div>}
                  </div>
                </div>
              )}

              {/* Highlights */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Property Highlights</h3>
                <ul className="space-y-3">
                  {listing.authorityVerified && <li className="flex items-center gap-3 text-gray-600"><FaCheckCircle className="text-green-500 flex-shrink-0" /><span>Authority Verified</span></li>}
                  {listing.nearGanga        && <li className="flex items-center gap-3 text-gray-600"><FaWater className="text-cyan-500 flex-shrink-0" /><span>Near Ganga / Sangam</span></li>}
                  {listing.pureVegetarian   && <li className="flex items-center gap-3 text-gray-600"><FaLeaf className="text-green-500 flex-shrink-0" /><span>Pure Vegetarian Kitchen</span></li>}
                  {listing.peacefulArea     && <li className="flex items-center gap-3 text-gray-600"><span>🧘</span><span>Peaceful, Quiet Area</span></li>}
                  {transportList.length > 0 && <li className="flex items-center gap-3 text-gray-600"><FaBus className="text-blue-500 flex-shrink-0" /><span>{transportList.length} Transport Option{transportList.length > 1 ? 's' : ''} Nearby</span></li>}
                  {diningList.length > 0    && <li className="flex items-center gap-3 text-gray-600"><FaUtensils className="text-yellow-500 flex-shrink-0" /><span>{diningList[0].label}</span></li>}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── RATINGS & REVIEWS ──────────────────────────────────────────────── */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Guest Reviews</h2>
              {ratingsData.count > 0 && (
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-3xl font-bold text-orange-500">{ratingsData.average}</span>
                  <div className="flex text-yellow-400 text-lg">
                    {[1,2,3,4,5].map(s => (
                      s <= Math.round(ratingsData.average)
                        ? <FaStar key={s} />
                        : s - 0.5 <= ratingsData.average
                          ? <FaStarHalfAlt key={s} />
                          : <FaRegStar key={s} />
                    ))}
                  </div>
                  <span className="text-gray-500 text-sm">({ratingsData.count} review{ratingsData.count !== 1 ? 's' : ''})</span>
                </div>
              )}
            </div>
            {currentUser && listing.userRef !== currentUser._id && (
              <button
                onClick={() => setShowRF(p => !p)}
                className="flex items-center gap-2 px-5 py-2.5 bg-orange-500 text-white rounded-xl font-semibold hover:bg-orange-600 transition"
              >
                <FiEdit2 /> {showRatingForm ? 'Cancel' : 'Write a Review'}
              </button>
            )}
          </div>

          {/* Sub-score averages */}
          {ratingsData.count > 0 && (ratingsData.cleanliness || ratingsData.location || ratingsData.valueForMoney) && (
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label: 'Cleanliness',    val: ratingsData.cleanliness },
                { label: 'Location',       val: ratingsData.location },
                { label: 'Value for Money',val: ratingsData.valueForMoney },
              ].map(({ label, val }) => val && (
                <div key={label} className="bg-white rounded-xl shadow p-4 text-center border border-gray-100">
                  <div className="text-xl font-bold text-orange-500">{val}</div>
                  <div className="text-yellow-400 text-sm">{'★'.repeat(Math.round(val))}{'☆'.repeat(5 - Math.round(val))}</div>
                  <div className="text-xs text-gray-500 mt-1">{label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Review form */}
          <AnimatePresence>
            {showRatingForm && (
              <motion.form
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleSubmitRating}
                className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-orange-100"
              >
                <h3 className="text-lg font-bold text-gray-800 mb-5">Your Review</h3>

                {/* Star picker */}
                <div className="mb-5">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Overall Rating *</label>
                  <div className="flex gap-2">
                    {[1,2,3,4,5].map(s => (
                      <button
                        key={s} type="button"
                        onClick={() => setRatingForm(p => ({ ...p, rating: s }))}
                        className="text-3xl transition-transform hover:scale-110"
                      >
                        {s <= ratingForm.rating ? <FaStar className="text-yellow-400" /> : <FaRegStar className="text-gray-300" />}
                      </button>
                    ))}
                    <span className="ml-2 text-gray-500 text-sm self-center">{ratingForm.rating}/5</span>
                  </div>
                </div>

                {/* Sub-scores */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
                  {[
                    { key: 'cleanliness',   label: 'Cleanliness' },
                    { key: 'location',      label: 'Location' },
                    { key: 'valueForMoney', label: 'Value for Money' },
                  ].map(({ key, label }) => (
                    <div key={key}>
                      <label className="block text-xs font-medium text-gray-600 mb-1">{label} <span className="text-gray-400">(optional)</span></label>
                      <div className="flex gap-1">
                        {[1,2,3,4,5].map(s => (
                          <button
                            key={s} type="button"
                            onClick={() => setRatingForm(p => ({ ...p, [key]: s }))}
                            className="text-lg transition-transform hover:scale-110"
                          >
                            {s <= ratingForm[key] ? <FaStar className="text-yellow-300" /> : <FaRegStar className="text-gray-200" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Comment */}
                <div className="mb-5">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Comment * <span className="text-gray-400 text-xs">(min 10 chars)</span></label>
                  <textarea
                    required minLength={10} maxLength={600} rows={4}
                    value={ratingForm.comment}
                    onChange={e => setRatingForm(p => ({ ...p, comment: e.target.value }))}
                    placeholder="Share your experience with this property…"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none text-sm"
                  />
                  <div className="text-right text-xs text-gray-400 mt-1">{ratingForm.comment.length}/600</div>
                </div>

                {ratingError   && <p className="text-red-600 text-sm mb-3 flex items-center gap-1"><FiAlertTriangle />{ratingError}</p>}
                {ratingSuccess && <p className="text-green-600 text-sm mb-3 flex items-center gap-1"><FiAward />{ratingSuccess}</p>}

                <button
                  type="submit" disabled={ratingLoading}
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-semibold hover:from-orange-600 hover:to-orange-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {ratingLoading ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />Submitting…</> : '⭐ Submit Review'}
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Reviews list */}
          {ratingsData.ratings.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <FaStar className="text-4xl mx-auto mb-3 text-gray-200" />
              <p>No reviews yet. Be the first to share your experience!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-5">
              {ratingsData.ratings.map(r => (
                <div key={r._id} className="bg-white rounded-2xl shadow p-5 border border-gray-100">
                  <div className="flex items-start gap-3">
                    <img
                      src={r.avatar || 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png'}
                      alt={r.username}
                      className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-gray-800 text-sm truncate">{r.username}</p>
                        <div className="flex items-center gap-1 flex-shrink-0">
                          <span className="text-yellow-400 text-sm">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                          <span className="text-xs text-gray-500">{r.rating}/5</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {new Date(r.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm mt-3 leading-relaxed">{r.comment}</p>
                  {(r.cleanliness || r.location || r.valueForMoney) && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {r.cleanliness   && <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">🧹 Cleanliness {r.cleanliness}/5</span>}
                      {r.location      && <span className="text-xs bg-green-50 text-green-600 px-2 py-0.5 rounded-full">📍 Location {r.location}/5</span>}
                      {r.valueForMoney && <span className="text-xs bg-orange-50 text-orange-600 px-2 py-0.5 rounded-full">💰 Value {r.valueForMoney}/5</span>}
                    </div>
                  )}
                  {/* Author can delete their own review */}
                  {currentUser?._id === r.userId && (
                    <button
                      onClick={() => handleDeleteRating(params.listingId)}
                      className="mt-3 flex items-center gap-1 text-xs text-red-400 hover:text-red-600 transition"
                    >
                      <FiTrash2 /> Delete my review
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Property-context chatbot — replaces global one on this page */}
      <Chatbot propertyContext={listing} />
    </div>
  );
}