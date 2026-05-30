// import { useState } from 'react';
// import {
//   getDownloadURL,
//   getStorage,
//   ref,
//   uploadBytesResumable,
// } from 'firebase/storage';
// import { app } from '../firebase';
// import { useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   FiUpload, FiTrash2, FiHome, FiMapPin, FiFileText,
//   FiDollarSign, FiImage, FiCheckCircle, FiAlertCircle,
//   FiPlus, FiTag, FiPercent, FiUsers, FiWifi, FiMap,
// } from 'react-icons/fi';
// import {
//   FaBed, FaBath, FaRupeeSign, FaCar, FaCouch,
//   FaLeaf, FaPray, FaWater, FaShieldAlt, FaUserFriends,
// } from 'react-icons/fa';
// import { GiTempleGate } from 'react-icons/gi';
// import { MdSpa, MdVerified } from 'react-icons/md';

// export default function CreateListing() {
//   const { currentUser } = useSelector((state) => state.user);
//   const navigate = useNavigate();
//   const [files, setFiles] = useState([]);

//   const [formData, setFormData] = useState({
//     imageUrls: [],
//     name: '',
//     description: '',
//     address: '',
//     type: 'rent',
//     bedrooms: 1,
//     bathrooms: 1,
//     regularPrice: 500,
//     discountPrice: 0,
//     offer: false,
//     parking: false,
//     furnished: false,

//     // Ritual-friendly
//     nearGanga: false,
//     pureVegetarian: false,
//     nearTemple: false,
//     distanceFromGhat: '',

//     // Budget optimizer
//     pricePerNight: '',
//     weeklyDiscount: 0,
//     monthlyDiscount: 0,
//     budgetCategory: 'mid',
//     peacefulArea: false,

//     // Shared pilgrim booking
//     sharedRoomAvailable: false,
//     totalBeds: '',
//     availableBeds: '',
//     verifiedPilgrimHost: false,
//     allowsSoloTravelers: false,
//     pilgrimGroupType: 'mixed',

//     // Location
//     latitude: '',
//     longitude: '',

//     // Authority
//     authorityVerified: false,
//     registrationNumber: '',
//     availabilityStatus: 'available',

//     // Tags
//     tags: [],
//     tagInput: '',
//   });

//   const [imageUploadError, setImageUploadError] = useState(false);
//   const [uploading, setUploading] = useState(false);
//   const [uploadProgress, setUploadProgress] = useState({});
//   const [error, setError] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [successMessage, setSuccessMessage] = useState('');
//   const [activeSection, setActiveSection] = useState('images');

//   const sections = [
//     { id: 'images', label: 'Images', icon: FiImage },
//     { id: 'basic', label: 'Basic Info', icon: FiHome },
//     { id: 'ritual', label: 'Ritual', icon: FaPray },
//     { id: 'budget', label: 'Budget', icon: FaRupeeSign },
//     { id: 'shared', label: 'Shared', icon: FiUsers },
//     { id: 'location', label: 'Location', icon: FiMapPin },
//   ];

//   const handleImageSubmit = () => {
//     if (files.length > 0 && files.length + formData.imageUrls.length < 7) {
//       setUploading(true);
//       setImageUploadError(false);
//       const promises = files.map((f, i) => storeImage(f, i));
//       Promise.all(promises)
//         .then((urls) => {
//           setFormData({ ...formData, imageUrls: formData.imageUrls.concat(urls) });
//           setUploading(false);
//           setFiles([]);
//           setUploadProgress({});
//           setSuccessMessage('Images uploaded!');
//           setTimeout(() => setSuccessMessage(''), 3000);
//         })
//         .catch(() => {
//           setImageUploadError('Image upload failed (2 mb max per image)');
//           setUploading(false);
//           setUploadProgress({});
//         });
//     } else {
//       setImageUploadError('You can only upload 6 images per listing');
//     }
//   };

//   const storeImage = async (file, index) => {
//     return new Promise((resolve, reject) => {
//       const storage = getStorage(app);
//       const fileName = new Date().getTime() + '-' + file.name;
//       const storageRef = ref(storage, `listings/${fileName}`);
//       const uploadTask = uploadBytesResumable(storageRef, file);
//       uploadTask.on(
//         'state_changed',
//         (snapshot) => {
//           const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
//           setUploadProgress((prev) => ({ ...prev, [index]: Math.round(progress) }));
//         },
//         reject,
//         () => getDownloadURL(uploadTask.snapshot.ref).then(resolve)
//       );
//     });
//   };

//   const handleRemoveImage = (index) => {
//     setFormData({ ...formData, imageUrls: formData.imageUrls.filter((_, i) => i !== index) });
//   };

//   const handleChange = (e) => {
//     const { id, value, type, checked } = e.target;
//     if (id === 'sale' || id === 'rent') return setFormData({ ...formData, type: id });
//     if (type === 'checkbox') {
//       const newData = { ...formData, [id]: checked };
//       if (id === 'offer' && !checked) newData.discountPrice = 0;
//       return setFormData(newData);
//     }
//     if (type === 'number') return setFormData({ ...formData, [id]: Number(value) });
//     setFormData({ ...formData, [id]: value });
//   };

//   const handleAddTag = (e) => {
//     e.preventDefault();
//     const tag = formData.tagInput.trim().toLowerCase();
//     if (tag && !formData.tags.includes(tag)) {
//       setFormData({ ...formData, tags: [...formData.tags, tag], tagInput: '' });
//     }
//   };

//   const handleRemoveTag = (tag) => {
//     setFormData({ ...formData, tags: formData.tags.filter((t) => t !== tag) });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (formData.imageUrls.length < 1) return setError('You must upload at least one image');
//     if (Number(formData.regularPrice) < Number(formData.discountPrice))
//       return setError('Discount price must be lower than regular price');

//     setLoading(true);
//     setError(false);

//     const { tagInput, ...rest } = formData;
//     const listingData = {
//       ...rest,
//       userRef: currentUser._id,
//       name: formData.name.trim(),
//       description: formData.description.trim(),
//       address: formData.address.trim(),
//       regularPrice: Number(formData.regularPrice),
//       discountPrice: Number(formData.discountPrice),
//       bedrooms: Number(formData.bedrooms),
//       bathrooms: Number(formData.bathrooms),
//       distanceFromGhat: formData.distanceFromGhat !== '' ? Number(formData.distanceFromGhat) : null,
//       pricePerNight: formData.pricePerNight !== '' ? Number(formData.pricePerNight) : null,
//       weeklyDiscount: Number(formData.weeklyDiscount),
//       monthlyDiscount: Number(formData.monthlyDiscount),
//       totalBeds: formData.totalBeds !== '' ? Number(formData.totalBeds) : null,
//       availableBeds: formData.availableBeds !== '' ? Number(formData.availableBeds) : null,
//       latitude: formData.latitude !== '' ? Number(formData.latitude) : null,
//       longitude: formData.longitude !== '' ? Number(formData.longitude) : null,
//     };

//     try {
//       const res = await fetch('/api/listing/create', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(listingData),
//       });
//       const data = await res.json();
//       setLoading(false);
//       if (!res.ok) return setError(data.message || 'Failed to create listing');
//       setSuccessMessage('Listing created successfully!');
//       setTimeout(() => navigate(`/listing/${data._id}`), 1500);
//     } catch (err) {
//       setError(err.message || 'Failed to create listing');
//       setLoading(false);
//     }
//   };

//   const inputClass =
//     'w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all text-gray-800';

//   const CheckToggle = ({ id, label, icon: Icon, checked }) => (
//     <label className="flex items-center gap-2 cursor-pointer select-none">
//       <input type="checkbox" id={id} checked={checked} onChange={handleChange} className="hidden" />
//       <div
//         className={`w-10 h-6 rounded-full transition-colors relative ${checked ? 'bg-orange-500' : 'bg-gray-300'}`}
//       >
//         <div
//           className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
//             checked ? 'translate-x-5' : 'translate-x-1'
//           }`}
//         />
//       </div>
//       {Icon && <Icon className={checked ? 'text-orange-500' : 'text-gray-400'} />}
//       <span className="text-sm text-gray-700 font-medium">{label}</span>
//     </label>
//   );

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 py-8 px-4">
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-30" style={{ animation: 'blob 7s infinite' }} />
//         <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-30" style={{ animation: 'blob 7s infinite', animationDelay: '2s' }} />
//       </div>
//       <style>{`@keyframes blob{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(30px,-50px) scale(1.1)}66%{transform:translate(-20px,20px) scale(.9)}}`}</style>

//       <div className="max-w-5xl mx-auto relative z-10">
//         <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
//           <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
//             Create New <span className="text-orange-500">Listing</span>
//           </h1>
//           <p className="text-gray-600">List your property for Maha Kumbh pilgrims on Nest Finder</p>
//         </motion.div>

//         {/* Section Nav */}
//         <div className="flex overflow-x-auto gap-2 pb-3 mb-6 scrollbar-hide">
//           {sections.map((s) => (
//             <button
//               key={s.id}
//               onClick={() => setActiveSection(s.id)}
//               className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
//                 activeSection === s.id
//                   ? 'bg-orange-500 text-white shadow-lg'
//                   : 'bg-white text-gray-600 hover:bg-orange-50'
//               }`}
//             >
//               <s.icon className="text-xs" />
//               {s.label}
//             </button>
//           ))}
//         </div>

//         <form onSubmit={handleSubmit}>
//           <div className="space-y-6">
//             {/* ── IMAGES ──────────────────────────────────────────────── */}
//             {activeSection === 'images' && (
//               <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 md:p-8 border border-white/20">
//                 <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-4">
//                   <FiImage className="text-orange-500" /> Property Images
//                 </h2>
//                 <div className="flex flex-col sm:flex-row gap-3 mb-4">
//                   <div className="flex-1">
//                     <input type="file" multiple accept="image/*" onChange={(e) => setFiles(Array.from(e.target.files))} className="hidden" id="file-upload" />
//                     <label htmlFor="file-upload" className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-orange-50 border-2 border-orange-200 border-dashed rounded-xl text-orange-600 hover:bg-orange-100 transition-colors cursor-pointer">
//                       <FiUpload /> <span>Choose Images ({files.length} selected)</span>
//                     </label>
//                   </div>
//                   <button type="button" disabled={uploading || files.length === 0} onClick={handleImageSubmit} className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-semibold shadow-lg disabled:opacity-50 flex items-center gap-2">
//                     <FiPlus /> Upload
//                   </button>
//                 </div>

//                 {Object.keys(uploadProgress).length > 0 && (
//                   <div className="space-y-2 mb-4">
//                     {Object.entries(uploadProgress).map(([idx, pct]) => (
//                       <div key={idx} className="flex items-center gap-3">
//                         <span className="text-sm text-gray-600">Image {Number(idx) + 1}</span>
//                         <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
//                           <div className="h-full bg-orange-500 transition-all" style={{ width: `${pct}%` }} />
//                         </div>
//                         <span className="text-sm text-gray-600">{pct}%</span>
//                       </div>
//                     ))}
//                   </div>
//                 )}

//                 {imageUploadError && <p className="text-red-500 text-sm flex items-center gap-1 mb-2"><FiAlertCircle /> {imageUploadError}</p>}
//                 {successMessage && <p className="text-green-500 text-sm flex items-center gap-1 mb-2"><FiCheckCircle /> {successMessage}</p>}

//                 {formData.imageUrls.length > 0 && (
//                   <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//                     {formData.imageUrls.map((url, index) => (
//                       <div key={url} className="relative group rounded-xl overflow-hidden shadow-lg">
//                         <img src={url} alt={`Listing ${index + 1}`} className="w-full h-32 object-cover" />
//                         <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
//                           <button type="button" onClick={() => handleRemoveImage(index)} className="p-2 bg-red-500 rounded-full text-white">
//                             <FiTrash2 />
//                           </button>
//                         </div>
//                         <span className="absolute top-2 left-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full">{index + 1}</span>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </motion.div>
//             )}

//             {/* ── BASIC INFO ───────────────────────────────────────────── */}
//             {activeSection === 'basic' && (
//               <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 md:p-8 border border-white/20 space-y-4">
//                 <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-2">
//                   <FiHome className="text-orange-500" /> Basic Information
//                 </h2>

//                 <div className="grid md:grid-cols-2 gap-4">
//                   <div className="relative">
//                     <FiHome className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                     <input type="text" id="name" placeholder="Property Name" required maxLength="62" minLength="10" value={formData.name} onChange={handleChange} className={`${inputClass} pl-10`} />
//                   </div>
//                   <div className="relative">
//                     <FiMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                     <input type="text" id="address" placeholder="Address" required value={formData.address} onChange={handleChange} className={`${inputClass} pl-10`} />
//                   </div>
//                 </div>

//                 <div className="relative">
//                   <FiFileText className="absolute left-3 top-4 text-gray-400" />
//                   <textarea id="description" placeholder="Description" required rows="4" value={formData.description} onChange={handleChange} className={`${inputClass} pl-10 resize-none`} />
//                 </div>

//                 {/* Type */}
//                 <div className="flex gap-4">
//                   {['rent', 'sale'].map((t) => (
//                     <label key={t} className="flex-1">
//                       <input type="checkbox" id={t} checked={formData.type === t} onChange={handleChange} className="hidden" />
//                       <div className={`p-4 rounded-xl border-2 cursor-pointer text-center transition-all ${formData.type === t ? 'border-orange-500 bg-orange-50 text-orange-600' : 'border-gray-200 text-gray-700 hover:border-orange-200'}`}>
//                         <span className="font-semibold capitalize">{t}</span>
//                       </div>
//                     </label>
//                   ))}
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <div className="relative">
//                     <FaBed className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                     <input type="number" id="bedrooms" min="1" required value={formData.bedrooms} onChange={handleChange} className={`${inputClass} pl-10`} placeholder="Bedrooms" />
//                   </div>
//                   <div className="relative">
//                     <FaBath className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                     <input type="number" id="bathrooms" min="1" required value={formData.bathrooms} onChange={handleChange} className={`${inputClass} pl-10`} placeholder="Bathrooms" />
//                   </div>
//                 </div>

//                 <div className="flex flex-wrap gap-4">
//                   <CheckToggle id="parking" label="Parking" icon={FaCar} checked={formData.parking} />
//                   <CheckToggle id="furnished" label="Furnished" icon={FaCouch} checked={formData.furnished} />
//                   <CheckToggle id="offer" label="Special Offer" icon={FiTag} checked={formData.offer} />
//                 </div>

//                 <div className="grid md:grid-cols-2 gap-4">
//                   <div className="relative">
//                     <FaRupeeSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                     <input type="number" id="regularPrice" required value={formData.regularPrice} onChange={handleChange} className={`${inputClass} pl-10`} placeholder="Regular Price / month" />
//                   </div>
//                   <div className="relative">
//                     <FiPercent className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                     <input type="number" id="discountPrice" required value={formData.discountPrice} onChange={handleChange} disabled={!formData.offer} className={`${inputClass} pl-10 ${!formData.offer ? 'opacity-50 cursor-not-allowed' : ''}`} placeholder="Discount Price" />
//                   </div>
//                 </div>

//                 {/* Availability Status */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">Availability Status</label>
//                   <select id="availabilityStatus" value={formData.availabilityStatus} onChange={handleChange} className={inputClass}>
//                     <option value="available">Available</option>
//                     <option value="limited">Limited Spots</option>
//                     <option value="booked">Fully Booked</option>
//                   </select>
//                 </div>

//                 {/* Tags */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">Tags (press Enter to add)</label>
//                   <div className="flex gap-2">
//                     <input type="text" id="tagInput" value={formData.tagInput} onChange={handleChange} placeholder="e.g. kumbh, sangam, ganga..." className={`${inputClass} flex-1`} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddTag(e); } }} />
//                     <button type="button" onClick={handleAddTag} className="px-4 py-3 bg-orange-500 text-white rounded-xl font-semibold">Add</button>
//                   </div>
//                   <div className="flex flex-wrap gap-2 mt-2">
//                     {formData.tags.map((tag) => (
//                       <span key={tag} className="flex items-center gap-1 bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">
//                         #{tag}
//                         <button type="button" onClick={() => handleRemoveTag(tag)} className="ml-1 hover:text-red-500"><FiTrash2 className="text-xs" /></button>
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </motion.div>
//             )}

//             {/* ── RITUAL-FRIENDLY ─────────────────────────────────────── */}
//             {activeSection === 'ritual' && (
//               <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 md:p-8 border border-white/20 space-y-6">
//                 <div>
//                   <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-1">
//                     <FaPray className="text-orange-500" /> Ritual-Friendly Stay
//                   </h2>
//                   <p className="text-sm text-gray-500">Help pilgrims find spiritually aligned accommodation</p>
//                 </div>

//                 <div className="bg-orange-50 rounded-2xl p-4 space-y-4">
//                   <CheckToggle id="nearGanga" label="Near Ganga / Sangam area" icon={FaWater} checked={formData.nearGanga} />
//                   <CheckToggle id="nearTemple" label="Near Temple / Ghat" icon={GiTempleGate} checked={formData.nearTemple} />
//                   <CheckToggle id="pureVegetarian" label="Pure Vegetarian Kitchen Only" icon={FaLeaf} checked={formData.pureVegetarian} />
//                   <CheckToggle id="peacefulArea" label="Peaceful / Quiet Area" icon={MdSpa} checked={formData.peacefulArea} />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">Distance from nearest Ghat (km)</label>
//                   <input type="number" id="distanceFromGhat" min="0" step="0.1" value={formData.distanceFromGhat} onChange={handleChange} className={inputClass} placeholder="e.g. 0.5" />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">Authority Registration Number</label>
//                   <div className="relative">
//                     <FaShieldAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                     <input type="text" id="registrationNumber" value={formData.registrationNumber} onChange={handleChange} className={`${inputClass} pl-10`} placeholder="Govt. registration / permit number" />
//                   </div>
//                 </div>

//                 <CheckToggle id="authorityVerified" label="Authority Verified Listing" icon={MdVerified} checked={formData.authorityVerified} />
//               </motion.div>
//             )}

//             {/* ── BUDGET OPTIMIZER ─────────────────────────────────────── */}
//             {activeSection === 'budget' && (
//               <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 md:p-8 border border-white/20 space-y-6">
//                 <div>
//                   <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-1">
//                     <FaRupeeSign className="text-orange-500" /> Dynamic Budget Optimizer
//                   </h2>
//                   <p className="text-sm text-gray-500">Set staywise progressive pricing for longer stays</p>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">Budget Category</label>
//                   <div className="grid grid-cols-3 gap-3">
//                     {[
//                       { value: 'budget', label: '💰 Budget', desc: 'Under ₹1,000/night' },
//                       { value: 'mid', label: '🏠 Mid-Range', desc: '₹1,000–₹5,000' },
//                       { value: 'premium', label: '⭐ Premium', desc: '₹5,000+' },
//                     ].map((cat) => (
//                       <label key={cat.value} className="cursor-pointer">
//                         <input type="radio" name="budgetCategory" value={cat.value} checked={formData.budgetCategory === cat.value} onChange={() => setFormData({ ...formData, budgetCategory: cat.value })} className="hidden" />
//                         <div className={`p-3 rounded-xl border-2 text-center transition-all ${formData.budgetCategory === cat.value ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-orange-200'}`}>
//                           <div className="font-semibold text-sm text-gray-800">{cat.label}</div>
//                           <div className="text-xs text-gray-500 mt-1">{cat.desc}</div>
//                         </div>
//                       </label>
//                     ))}
//                   </div>
//                 </div>

//                 <div className="grid md:grid-cols-3 gap-4">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Price Per Night (₹)</label>
//                     <input type="number" id="pricePerNight" min="0" value={formData.pricePerNight} onChange={handleChange} className={inputClass} placeholder="Optional" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Weekly Discount (%)</label>
//                     <input type="number" id="weeklyDiscount" min="0" max="90" value={formData.weeklyDiscount} onChange={handleChange} className={inputClass} placeholder="7+ day stays" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Monthly Discount (%)</label>
//                     <input type="number" id="monthlyDiscount" min="0" max="90" value={formData.monthlyDiscount} onChange={handleChange} className={inputClass} placeholder="30+ day stays" />
//                   </div>
//                 </div>

//                 {(formData.weeklyDiscount > 0 || formData.monthlyDiscount > 0) && (
//                   <div className="bg-green-50 rounded-xl p-4 border border-green-100">
//                     <h3 className="text-sm font-semibold text-green-700 mb-2">Staywise Pricing Preview</h3>
//                     <div className="space-y-1 text-sm text-green-600">
//                       <div className="flex justify-between">
//                         <span>Regular (monthly)</span>
//                         <span>₹{formData.regularPrice.toLocaleString('en-IN')}</span>
//                       </div>
//                       {formData.weeklyDiscount > 0 && (
//                         <div className="flex justify-between">
//                           <span>7+ day stay ({formData.weeklyDiscount}% off)</span>
//                           <span>₹{Math.round(formData.regularPrice * (1 - formData.weeklyDiscount / 100)).toLocaleString('en-IN')}</span>
//                         </div>
//                       )}
//                       {formData.monthlyDiscount > 0 && (
//                         <div className="flex justify-between">
//                           <span>30+ day stay ({formData.monthlyDiscount}% off)</span>
//                           <span>₹{Math.round(formData.regularPrice * (1 - formData.monthlyDiscount / 100)).toLocaleString('en-IN')}</span>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 )}
//               </motion.div>
//             )}

//             {/* ── SHARED PILGRIM BOOKING ───────────────────────────────── */}
//             {activeSection === 'shared' && (
//               <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 md:p-8 border border-white/20 space-y-6">
//                 <div>
//                   <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-1">
//                     <FiUsers className="text-orange-500" /> Shared Pilgrim Booking
//                   </h2>
//                   <p className="text-sm text-gray-500">Enable solo travelers to join shared rooms for Kumbh Yatra</p>
//                 </div>

//                 <div className="bg-blue-50 rounded-2xl p-4 space-y-4">
//                   <CheckToggle id="sharedRoomAvailable" label="Shared Room Available" icon={FiUsers} checked={formData.sharedRoomAvailable} />
//                   <CheckToggle id="allowsSoloTravelers" label="Allows Solo Travelers (Roommate Finder)" icon={FaUserFriends} checked={formData.allowsSoloTravelers} />
//                   <CheckToggle id="verifiedPilgrimHost" label="Verified Pilgrim Host" icon={FaShieldAlt} checked={formData.verifiedPilgrimHost} />
//                 </div>

//                 {formData.sharedRoomAvailable && (
//                   <div className="grid grid-cols-2 gap-4">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-2">Total Beds</label>
//                       <input type="number" id="totalBeds" min="1" value={formData.totalBeds} onChange={handleChange} className={inputClass} placeholder="Total bed count" />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-2">Available Beds</label>
//                       <input type="number" id="availableBeds" min="0" value={formData.availableBeds} onChange={handleChange} className={inputClass} placeholder="Currently open beds" />
//                     </div>
//                   </div>
//                 )}

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">Pilgrim Group Type</label>
//                   <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
//                     {[
//                       { value: 'family', label: '👨‍👩‍👧 Family' },
//                       { value: 'solo', label: '🧍 Solo' },
//                       { value: 'group', label: '👥 Group' },
//                       { value: 'mixed', label: '🔀 Mixed' },
//                     ].map((g) => (
//                       <label key={g.value} className="cursor-pointer">
//                         <input type="radio" name="pilgrimGroupType" value={g.value} checked={formData.pilgrimGroupType === g.value} onChange={() => setFormData({ ...formData, pilgrimGroupType: g.value })} className="hidden" />
//                         <div className={`p-3 rounded-xl border-2 text-center transition-all text-sm font-medium ${formData.pilgrimGroupType === g.value ? 'border-orange-500 bg-orange-50 text-orange-600' : 'border-gray-200 text-gray-700 hover:border-orange-200'}`}>
//                           {g.label}
//                         </div>
//                       </label>
//                     ))}
//                   </div>
//                 </div>
//               </motion.div>
//             )}

//             {/* ── LOCATION ─────────────────────────────────────────────── */}
//             {activeSection === 'location' && (
//               <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 md:p-8 border border-white/20 space-y-6">
//                 <div>
//                   <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-1">
//                     <FiMap className="text-orange-500" /> Location & Offline Map
//                   </h2>
//                   <p className="text-sm text-gray-500">GPS coordinates enable offline navigation for pilgrims</p>
//                 </div>

//                 <div className="grid md:grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Latitude</label>
//                     <input type="number" id="latitude" step="any" value={formData.latitude} onChange={handleChange} className={inputClass} placeholder="e.g. 25.4358" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Longitude</label>
//                     <input type="number" id="longitude" step="any" value={formData.longitude} onChange={handleChange} className={inputClass} placeholder="e.g. 81.8463" />
//                   </div>
//                 </div>

//                 {formData.latitude && formData.longitude && (
//                   <div className="bg-green-50 rounded-xl p-4 border border-green-100 flex items-center gap-3">
//                     <FiMap className="text-green-500 text-xl" />
//                     <div>
//                       <p className="text-sm font-semibold text-green-700">Location set for offline maps</p>
//                       <p className="text-xs text-green-600">Pilgrims can download directions for offline navigation during Kumbh</p>
//                     </div>
//                   </div>
//                 )}

//                 <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
//                   <p className="text-sm font-semibold text-orange-700 flex items-center gap-2"><FiWifi className="line-through" /> Offline Mode Support</p>
//                   <p className="text-xs text-orange-600 mt-1">When coordinates are provided, pilgrims can download booking details and map directions for use without internet connectivity during Maha Kumbh.</p>
//                 </div>
//               </motion.div>
//             )}
//           </div>

//           {/* Section navigation buttons */}
//           <div className="flex justify-between mt-6 gap-4">
//             <button
//               type="button"
//               onClick={() => {
//                 const idx = sections.findIndex(s => s.id === activeSection);
//                 if (idx > 0) setActiveSection(sections[idx - 1].id);
//               }}
//               className="px-6 py-3 border-2 border-orange-500 text-orange-500 rounded-xl font-semibold hover:bg-orange-50 transition-all disabled:opacity-30"
//               disabled={activeSection === sections[0].id}
//             >
//               ← Previous
//             </button>

//             {activeSection !== sections[sections.length - 1].id ? (
//               <button
//                 type="button"
//                 onClick={() => {
//                   const idx = sections.findIndex(s => s.id === activeSection);
//                   setActiveSection(sections[idx + 1].id);
//                 }}
//                 className="px-6 py-3 bg-orange-500 text-white rounded-xl font-semibold shadow-lg hover:bg-orange-600 transition-all"
//               >
//                 Next →
//               </button>
//             ) : (
//               <motion.button
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//                 type="submit"
//                 disabled={loading || uploading}
//                 className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
//               >
//                 {loading ? (
//                   <><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> Creating...</>
//                 ) : (
//                   <><FiCheckCircle /> Create Listing</>
//                 )}
//               </motion.button>
//             )}
//           </div>

//           <AnimatePresence>
//             {error && (
//               <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 p-4 bg-red-100 text-red-700 rounded-xl flex items-center gap-2">
//                 <FiAlertCircle /> {error}
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </form>
//       </div>
//     </div>
//   );
// }


import { useState } from 'react';
import { getDownloadURL, getStorage, ref, uploadBytesResumable } from 'firebase/storage';
import { app } from '../firebase';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiUpload, FiTrash2, FiHome, FiMapPin, FiFileText,
  FiCheckCircle, FiAlertCircle, FiPlus, FiTag, FiPercent,
  FiUsers, FiMap, FiImage,
} from 'react-icons/fi';
import {
  FaBed, FaBath, FaRupeeSign, FaCar, FaCouch,
  FaLeaf, FaPray, FaWater, FaShieldAlt, FaUserFriends,
  FaBus, FaShip, FaBiking, FaUtensils,
} from 'react-icons/fa';
import { MdVerified } from 'react-icons/md';

const SUB_TYPES = [
  { value: 'apartment',   label: '🏢 Apartment' },
  { value: 'house',       label: '🏠 House' },
  { value: 'dharamshala', label: '🛕 Dharamshala' },
  { value: 'gupta',       label: '🏘️ Gupta' },
  { value: 'guesthouse',  label: '🛎️ Guesthouse' },
  { value: 'tent',        label: '⛺ Tent / Temporary' },
  { value: 'hotel',       label: '🏨 Hotel' },
];

const SECTIONS = [
  { id: 'images',   label: 'Images',    icon: FiImage },
  { id: 'basic',    label: 'Basic',     icon: FiHome },
  { id: 'ritual',   label: 'Ritual',    icon: FaPray },
  { id: 'dining',   label: 'Dining',    icon: FaUtensils },
  { id: 'transport',label: 'Transport', icon: FaBus },
  { id: 'budget',   label: 'Budget',    icon: FaRupeeSign },
  { id: 'shared',   label: 'Shared',    icon: FiUsers },
  { id: 'location', label: 'Location',  icon: FiMap },
];

const defaultForm = {
  imageUrls: [], name: '', description: '', address: '',
  type: 'rent', subType: 'apartment',
  bedrooms: 1, bathrooms: 1,
  regularPrice: 500, discountPrice: 0,
  offer: false, parking: false, furnished: false,
  // ritual
  nearGanga: false, pureVegetarian: false, nearTemple: false,
  distanceFromGhat: '', peacefulArea: false,
  // dining
  diningOptions: { breakfastIncluded: false, lunchIncluded: false, dinnerIncluded: false, allMealsIncluded: false },
  // transport
  transport: { parateBoat: false, riksha: false, yatraBus: false, autoRickshaw: false },
  // budget
  pricePerNight: '', weeklyDiscount: 0, monthlyDiscount: 0, budgetCategory: 'mid',
  // shared
  sharedRoomAvailable: false, totalBeds: '', availableBeds: '',
  verifiedPilgrimHost: false, allowsSoloTravelers: false, pilgrimGroupType: 'mixed',
  // location
  latitude: '', longitude: '',
  // authority
  authorityVerified: false, registrationNumber: '', availabilityStatus: 'available',
  // tags
  tags: [], tagInput: '',
};

export default function CreateListing() {
  const { currentUser } = useSelector((s) => s.user);
  const navigate = useNavigate();
  const [files, setFiles]               = useState([]);
  const [formData, setFormData]         = useState(defaultForm);
  const [imageUploadError, setImgErr]   = useState('');
  const [uploading, setUploading]       = useState(false);
  const [uploadProgress, setProgress]   = useState({});
  const [error, setError]               = useState('');
  const [loading, setLoading]           = useState(false);
  const [successMsg, setSuccessMsg]     = useState('');
  const [activeSection, setActiveSection] = useState('images');

  // ── AI price suggestion ───────────────────────────────────────────────────────
  const [priceLoading, setPriceLoading] = useState(false);
  const [priceSuggestion, setPriceSug]  = useState(null);

  const fetchPriceSuggestion = async () => {
    setPriceLoading(true); setPriceSug(null);
    try {
      const res = await fetch('/api/listing/suggest-price', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subType:          formData.subType,
          bedrooms:         formData.bedrooms,
          bathrooms:        formData.bathrooms,
          budgetCategory:   formData.budgetCategory,
          nearGanga:        formData.nearGanga,
          nearTemple:       formData.nearTemple,
          pureVegetarian:   formData.pureVegetarian,
          furnished:        formData.furnished,
          distanceFromGhat: formData.distanceFromGhat || null,
          type:             formData.type,
        }),
      });
      const data = await res.json();
      if (res.ok) setPriceSug(data);
    } catch { /* ignore */ }
    finally  { setPriceLoading(false); }
  };

  const applyPriceSuggestion = () => {
    if (!priceSuggestion) return;
    setFormData(p => ({
      ...p,
      regularPrice:    priceSuggestion.suggestedRegularPrice,
      pricePerNight:   priceSuggestion.suggestedPricePerNight,
      weeklyDiscount:  priceSuggestion.weeklyDiscount,
      monthlyDiscount: priceSuggestion.monthlyDiscount,
    }));
    setPriceSug(null);
  };

  // ── image upload ─────────────────────────────────────────────────────────────
  const handleImageSubmit = () => {
    if (!files.length || files.length + formData.imageUrls.length > 6)
      return setImgErr('You can only upload 6 images per listing');
    setUploading(true); setImgErr('');
    Promise.all(files.map((f, i) => storeImage(f, i)))
      .then((urls) => {
        setFormData(p => ({ ...p, imageUrls: [...p.imageUrls, ...urls] }));
        setUploading(false); setFiles([]); setProgress({});
        setSuccessMsg('Images uploaded!'); setTimeout(() => setSuccessMsg(''), 3000);
      })
      .catch(() => { setImgErr('Upload failed (2 MB max)'); setUploading(false); setProgress({}); });
  };

  const storeImage = (file, idx) => new Promise((res, rej) => {
    const storage = getStorage(app);
    const task = uploadBytesResumable(ref(storage, `listings/${Date.now()}-${file.name}`), file);
    task.on('state_changed',
      s => setProgress(p => ({ ...p, [idx]: Math.round((s.bytesTransferred / s.totalBytes) * 100) })),
      rej,
      () => getDownloadURL(task.snapshot.ref).then(res)
    );
  });

  // ── form change ───────────────────────────────────────────────────────────────
  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    if (id === 'sale' || id === 'rent') return setFormData(p => ({ ...p, type: id }));
    if (type === 'checkbox') {
      const next = { ...formData, [id]: checked };
      if (id === 'offer' && !checked) next.discountPrice = 0;
      return setFormData(next);
    }
    if (type === 'number') return setFormData(p => ({ ...p, [id]: Number(value) }));
    setFormData(p => ({ ...p, [id]: value }));
  };

  const handleNestedCheck = (group, key) => {
    setFormData(p => ({ ...p, [group]: { ...p[group], [key]: !p[group][key] } }));
  };

  const handleAddTag = (e) => {
    e.preventDefault();
    const tag = formData.tagInput.trim().toLowerCase();
    if (tag && !formData.tags.includes(tag))
      setFormData(p => ({ ...p, tags: [...p.tags, tag], tagInput: '' }));
  };

  // ── submit ────────────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.imageUrls.length) return setError('Upload at least one image');
    if (!formData.registrationNumber?.trim())
      return setError('Government registration / permit number is required to list a property');
    if (+formData.regularPrice < +formData.discountPrice)
      return setError('Discount price must be less than regular price');
    setLoading(true); setError('');
    const { tagInput, ...rest } = formData;
    const body = {
      ...rest,
      userRef: currentUser._id,
      regularPrice: +formData.regularPrice, discountPrice: +formData.discountPrice,
      bedrooms: +formData.bedrooms, bathrooms: +formData.bathrooms,
      distanceFromGhat: formData.distanceFromGhat !== '' ? +formData.distanceFromGhat : null,
      pricePerNight:    formData.pricePerNight    !== '' ? +formData.pricePerNight    : null,
      weeklyDiscount:   +formData.weeklyDiscount,
      monthlyDiscount:  +formData.monthlyDiscount,
      totalBeds:        formData.totalBeds        !== '' ? +formData.totalBeds        : null,
      availableBeds:    formData.availableBeds     !== '' ? +formData.availableBeds   : null,
      latitude:         formData.latitude          !== '' ? +formData.latitude         : null,
      longitude:        formData.longitude         !== '' ? +formData.longitude        : null,
    };
    try {
      const res  = await fetch('/api/listing/create', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const data = await res.json();
      setLoading(false);
      if (!res.ok) return setError(data.message || 'Failed to create listing');
      setSuccessMsg('Listing created!');
      setTimeout(() => navigate(`/listing/${data._id}`), 1200);
    } catch (err) { setError(err.message); setLoading(false); }
  };

  // ── shared UI ────────────────────────────────────────────────────────────────
  const inputCls = 'w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800 transition-all';

  const Toggle = ({ id, label, icon: Icon, checked, onChange }) => (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <input type="checkbox" id={id} checked={checked} onChange={onChange || handleChange} className="hidden" />
      <div className={`w-10 h-6 rounded-full relative transition-colors ${checked ? 'bg-orange-500' : 'bg-gray-300'}`}>
        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${checked ? 'translate-x-5' : 'translate-x-1'}`} />
      </div>
      {Icon && <Icon className={checked ? 'text-orange-500' : 'text-gray-400'} />}
      <span className="text-sm text-gray-700 font-medium">{label}</span>
    </label>
  );

  const navIdx = SECTIONS.findIndex(s => s.id === activeSection);
  const goNext = () => navIdx < SECTIONS.length - 1 && setActiveSection(SECTIONS[navIdx + 1].id);
  const goPrev = () => navIdx > 0 && setActiveSection(SECTIONS[navIdx - 1].id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-1">Create New <span className="text-orange-500">Listing</span></h1>
          <p className="text-gray-500 text-sm">List your property for Maha Kumbh pilgrims on Nest Finder</p>
        </motion.div>

        {/* Section nav */}
        <div className="flex overflow-x-auto gap-2 pb-3 mb-6 scrollbar-hide">
          {SECTIONS.map(s => (
            <button key={s.id} type="button" onClick={() => setActiveSection(s.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${activeSection === s.id ? 'bg-orange-500 text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-orange-50'}`}>
              <s.icon className="text-xs" />{s.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          {/* ── IMAGES ── */}
          {activeSection === 'images' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur rounded-3xl shadow-xl p-6 md:p-8 space-y-4">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2"><FiImage className="text-orange-500" /> Property Images</h2>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <input type="file" multiple accept="image/*" id="file-upload" className="hidden" onChange={e => setFiles(Array.from(e.target.files))} />
                  <label htmlFor="file-upload" className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-orange-50 border-2 border-orange-200 border-dashed rounded-xl text-orange-600 hover:bg-orange-100 cursor-pointer">
                    <FiUpload /> Choose Images ({files.length} selected)
                  </label>
                </div>
                <button type="button" disabled={uploading || !files.length} onClick={handleImageSubmit}
                  className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-semibold disabled:opacity-50 flex items-center gap-2">
                  <FiPlus /> Upload
                </button>
              </div>
              {Object.entries(uploadProgress).map(([i, p]) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-sm text-gray-600">Image {+i + 1}</span>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden"><div className="h-full bg-orange-500" style={{ width: `${p}%` }} /></div>
                  <span className="text-sm">{p}%</span>
                </div>
              ))}
              {imageUploadError && <p className="text-red-500 text-sm flex items-center gap-1"><FiAlertCircle />{imageUploadError}</p>}
              {successMsg       && <p className="text-green-500 text-sm flex items-center gap-1"><FiCheckCircle />{successMsg}</p>}
              {formData.imageUrls.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {formData.imageUrls.map((url, i) => (
                    <div key={url} className="relative group rounded-xl overflow-hidden shadow">
                      <img src={url} alt="" className="w-full h-32 object-cover" />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button type="button" onClick={() => setFormData(p => ({ ...p, imageUrls: p.imageUrls.filter((_, j) => j !== i) }))} className="p-2 bg-red-500 rounded-full text-white"><FiTrash2 /></button>
                      </div>
                      <span className="absolute top-2 left-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full">{i + 1}</span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* ── BASIC INFO ── */}
          {activeSection === 'basic' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur rounded-3xl shadow-xl p-6 md:p-8 space-y-5">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2"><FiHome className="text-orange-500" /> Basic Information</h2>

              {/* Property Sub-type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Property Sub-Type</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {SUB_TYPES.map(st => (
                    <label key={st.value} className="cursor-pointer">
                      <input type="radio" name="subType" value={st.value} checked={formData.subType === st.value} onChange={() => setFormData(p => ({ ...p, subType: st.value }))} className="hidden" />
                      <div className={`p-2 rounded-xl border-2 text-center text-sm font-medium transition-all ${formData.subType === st.value ? 'border-orange-500 bg-orange-50 text-orange-600' : 'border-gray-200 text-gray-600 hover:border-orange-200'}`}>{st.label}</div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="relative"><FiHome className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="text" id="name" placeholder="Property Name" required maxLength="62" minLength="10" value={formData.name} onChange={handleChange} className={`${inputCls} pl-10`} /></div>
                <div className="relative"><FiMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="text" id="address" placeholder="Address / Mohalla" required value={formData.address} onChange={handleChange} className={`${inputCls} pl-10`} /></div>
              </div>
              <div className="relative"><FiFileText className="absolute left-3 top-4 text-gray-400" /><textarea id="description" placeholder="Description" required rows="4" value={formData.description} onChange={handleChange} className={`${inputCls} pl-10 resize-none`} /></div>

              <div className="flex gap-4">
                {['rent', 'sale'].map(t => (
                  <label key={t} className="flex-1 cursor-pointer">
                    <input type="checkbox" id={t} checked={formData.type === t} onChange={handleChange} className="hidden" />
                    <div className={`p-4 rounded-xl border-2 text-center font-semibold capitalize transition-all ${formData.type === t ? 'border-orange-500 bg-orange-50 text-orange-600' : 'border-gray-200 text-gray-600 hover:border-orange-200'}`}>{t}</div>
                  </label>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="relative"><FaBed className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="number" id="bedrooms" min="1" required value={formData.bedrooms} onChange={handleChange} className={`${inputCls} pl-10`} placeholder="Bedrooms" /></div>
                <div className="relative"><FaBath className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="number" id="bathrooms" min="1" required value={formData.bathrooms} onChange={handleChange} className={`${inputCls} pl-10`} placeholder="Bathrooms" /></div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Toggle id="parking" label="Parking" icon={FaCar} checked={formData.parking} />
                <Toggle id="furnished" label="Furnished" icon={FaCouch} checked={formData.furnished} />
                <Toggle id="offer" label="Special Offer" icon={FiTag} checked={formData.offer} />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="relative"><FaRupeeSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="number" id="regularPrice" required value={formData.regularPrice} onChange={handleChange} className={`${inputCls} pl-10`} placeholder="Regular Price / month" /></div>
                <div className="relative"><FiPercent className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="number" id="discountPrice" required value={formData.discountPrice} onChange={handleChange} disabled={!formData.offer} className={`${inputCls} pl-10 ${!formData.offer ? 'opacity-40 cursor-not-allowed' : ''}`} placeholder="Discount Price" /></div>
              </div>

              <div><label className="block text-sm font-medium text-gray-700 mb-2">Availability Status</label>
                <select id="availabilityStatus" value={formData.availabilityStatus} onChange={handleChange} className={inputCls}>
                  <option value="available">Available</option>
                  <option value="limited">Limited Spots</option>
                  <option value="booked">Fully Booked</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                <div className="flex gap-2">
                  <input type="text" id="tagInput" value={formData.tagInput} onChange={handleChange} placeholder="e.g. kumbh, sangam…" className={`${inputCls} flex-1`} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddTag(e); } }} />
                  <button type="button" onClick={handleAddTag} className="px-4 py-3 bg-orange-500 text-white rounded-xl font-semibold">Add</button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.tags.map(tag => (
                    <span key={tag} className="flex items-center gap-1 bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">
                      #{tag}<button type="button" onClick={() => setFormData(p => ({ ...p, tags: p.tags.filter(t => t !== tag) }))} className="ml-1 hover:text-red-500"><FiTrash2 className="text-xs" /></button>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ── RITUAL ── */}
          {activeSection === 'ritual' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur rounded-3xl shadow-xl p-6 md:p-8 space-y-5">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2"><FaPray className="text-orange-500" /> Ritual-Friendly Stay</h2>
              <div className="bg-orange-50 rounded-2xl p-5 space-y-4">
                <Toggle id="nearGanga"      label="Near Ganga / Sangam area"      icon={FaWater}    checked={formData.nearGanga} />
                <Toggle id="nearTemple"     label="Near Temple / Ghat"            icon={FaShieldAlt} checked={formData.nearTemple} />
                <Toggle id="pureVegetarian" label="Pure Vegetarian Kitchen Only"  icon={FaLeaf}     checked={formData.pureVegetarian} />
                <Toggle id="peacefulArea"   label="Peaceful / Quiet Area"                           checked={formData.peacefulArea} />
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-2">Distance from nearest Ghat (km)</label>
                <input type="number" id="distanceFromGhat" min="0" step="0.1" value={formData.distanceFromGhat} onChange={handleChange} className={inputCls} placeholder="e.g. 0.5" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-2">Govt. Registration / Permit Number <span className="text-red-500">*</span></label>
                <div className="relative"><FaShieldAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" id="registrationNumber" required value={formData.registrationNumber} onChange={handleChange} className={`${inputCls} pl-10`} placeholder="Authority registration number (required)" /></div></div>
              <Toggle id="authorityVerified" label="Authority Verified Listing" icon={MdVerified} checked={formData.authorityVerified} />
            </motion.div>
          )}

          {/* ── DINING PATTU ── */}
          {activeSection === 'dining' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur rounded-3xl shadow-xl p-6 md:p-8 space-y-5">
              <div>
                <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2"><FaUtensils className="text-orange-500" /> Dining Pattern (Dining Pattu)</h2>
                <p className="text-sm text-gray-500 mt-1">Which meals are included in the stay price?</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'breakfastIncluded', label: '☀️ Breakfast Included' },
                  { key: 'lunchIncluded',     label: '🌤️ Lunch Included' },
                  { key: 'dinnerIncluded',    label: '🌙 Dinner Included' },
                  { key: 'allMealsIncluded',  label: '🍽️ All Meals Included (Full Board)' },
                ].map(d => (
                  <label key={d.key} className="cursor-pointer">
                    <input type="checkbox" checked={formData.diningOptions[d.key]}
                      onChange={() => handleNestedCheck('diningOptions', d.key)} className="hidden" />
                    <div className={`p-4 rounded-xl border-2 font-medium text-sm transition-all ${formData.diningOptions[d.key] ? 'border-orange-500 bg-orange-50 text-orange-600' : 'border-gray-200 text-gray-600 hover:border-orange-200'}`}>
                      {d.label}
                    </div>
                  </label>
                ))}
              </div>
              {formData.diningOptions.allMealsIncluded && (
                <div className="bg-green-50 rounded-xl p-4 border border-green-100 text-sm text-green-700">
                  ✅ Full board selected — breakfast, lunch & dinner all included in the price.
                </div>
              )}
            </motion.div>
          )}

          {/* ── TRANSPORT NEARBY ── */}
          {activeSection === 'transport' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur rounded-3xl shadow-xl p-6 md:p-8 space-y-5">
              <div>
                <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2"><FaBus className="text-orange-500" /> Transport Nearby</h2>
                <p className="text-sm text-gray-500 mt-1">Select transport options available near this property during Kumbh</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'parateBoat',  icon: FaShip,   label: '⛵ Parate / Boat Ghat Nearby',      desc: 'Access to river crossing boats' },
                  { key: 'riksha',      icon: FaBiking, label: '🛺 E-Riksha / Cycle Riksha',         desc: 'Local rickshaw services nearby' },
                  { key: 'yatraBus',    icon: FaBus,    label: '🚌 Yatra / Pilgrim Special Bus',      desc: 'Kumbh shuttle or special buses' },
                  { key: 'autoRickshaw',icon: FaCar,    label: '🚖 Auto Rickshaw',                    desc: 'Auto-rickshaw stand nearby' },
                ].map(t => (
                  <label key={t.key} className="cursor-pointer">
                    <input type="checkbox" checked={formData.transport[t.key]}
                      onChange={() => handleNestedCheck('transport', t.key)} className="hidden" />
                    <div className={`p-4 rounded-xl border-2 transition-all ${formData.transport[t.key] ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-orange-200'}`}>
                      <div className={`font-semibold text-sm mb-1 ${formData.transport[t.key] ? 'text-orange-600' : 'text-gray-700'}`}>{t.label}</div>
                      <div className="text-xs text-gray-500">{t.desc}</div>
                    </div>
                  </label>
                ))}
              </div>
            </motion.div>
          )}

          {/* ── BUDGET ── */}
          {activeSection === 'budget' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur rounded-3xl shadow-xl p-6 md:p-8 space-y-5">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2"><FaRupeeSign className="text-orange-500" /> Dynamic Budget Optimizer</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Budget Category</label>
                <div className="grid grid-cols-3 gap-3">
                  {[{ value: 'budget', label: '💰 Budget', desc: 'Under ₹1,000/night' }, { value: 'mid', label: '🏠 Mid-Range', desc: '₹1,000–₹5,000' }, { value: 'premium', label: '⭐ Premium', desc: '₹5,000+' }].map(c => (
                    <label key={c.value} className="cursor-pointer">
                      <input type="radio" name="budgetCategory" value={c.value} checked={formData.budgetCategory === c.value} onChange={() => setFormData(p => ({ ...p, budgetCategory: c.value }))} className="hidden" />
                      <div className={`p-3 rounded-xl border-2 text-center transition-all ${formData.budgetCategory === c.value ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-orange-200'}`}>
                        <div className="font-semibold text-sm text-gray-800">{c.label}</div>
                        <div className="text-xs text-gray-500 mt-1">{c.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-2">Price Per Night (₹)</label><input type="number" id="pricePerNight" min="0" value={formData.pricePerNight} onChange={handleChange} className={inputCls} placeholder="Optional" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-2">Weekly Discount (%)</label><input type="number" id="weeklyDiscount" min="0" max="90" value={formData.weeklyDiscount} onChange={handleChange} className={inputCls} placeholder="7+ day stays" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-2">Monthly Discount (%)</label><input type="number" id="monthlyDiscount" min="0" max="90" value={formData.monthlyDiscount} onChange={handleChange} className={inputCls} placeholder="30+ day stays" /></div>
              </div>
              {(formData.weeklyDiscount > 0 || formData.monthlyDiscount > 0) && (
                <div className="bg-green-50 rounded-xl p-4 border border-green-100 text-sm text-green-700 space-y-1">
                  <div className="flex justify-between"><span>Regular price</span><span>₹{(+formData.regularPrice).toLocaleString('en-IN')}</span></div>
                  {+formData.weeklyDiscount > 0 && <div className="flex justify-between"><span>7+ days ({formData.weeklyDiscount}% off)</span><span>₹{Math.round(+formData.regularPrice * (1 - formData.weeklyDiscount / 100)).toLocaleString('en-IN')}</span></div>}
                  {+formData.monthlyDiscount > 0 && <div className="flex justify-between"><span>30+ days ({formData.monthlyDiscount}% off)</span><span>₹{Math.round(+formData.regularPrice * (1 - formData.monthlyDiscount / 100)).toLocaleString('en-IN')}</span></div>}
                </div>
              )}

              {/* AI Price Suggestion */}
              <div className="border border-orange-200 rounded-2xl p-5 bg-orange-50">
                <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                  🤖 AI Price Suggestion
                </h3>
                <p className="text-xs text-gray-500 mb-3">
                  Analyse comparable listings and get a data-driven price recommendation for your property.
                </p>
                <button
                  type="button"
                  onClick={fetchPriceSuggestion}
                  disabled={priceLoading}
                  className="w-full py-2.5 rounded-xl bg-orange-500 text-white font-semibold text-sm hover:bg-orange-600 transition disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {priceLoading ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />Analysing…</> : '✨ Suggest Price'}
                </button>

                <AnimatePresence>
                  {priceSuggestion && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-4 bg-white rounded-xl p-4 border border-orange-200 space-y-2"
                    >
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Suggested Monthly Price</span>
                        <span className="font-bold text-orange-600">₹{priceSuggestion.suggestedRegularPrice?.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Suggested / Night</span>
                        <span className="font-semibold text-gray-800">₹{priceSuggestion.suggestedPricePerNight?.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Weekly Discount</span>
                        <span className="text-green-600 font-semibold">{priceSuggestion.weeklyDiscount}%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Monthly Discount</span>
                        <span className="text-green-600 font-semibold">{priceSuggestion.monthlyDiscount}%</span>
                      </div>
                      <p className="text-xs text-gray-400 pt-1 border-t border-gray-100">{priceSuggestion.explanation}</p>
                      <button
                        type="button"
                        onClick={applyPriceSuggestion}
                        className="w-full mt-2 py-2 rounded-xl bg-green-500 text-white font-semibold text-sm hover:bg-green-600 transition"
                      >
                        ✅ Apply This Price
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* ── SHARED PILGRIM ── */}
          {activeSection === 'shared' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur rounded-3xl shadow-xl p-6 md:p-8 space-y-5">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2"><FiUsers className="text-orange-500" /> Shared Pilgrim Booking</h2>
              <div className="bg-blue-50 rounded-2xl p-5 space-y-4">
                <Toggle id="sharedRoomAvailable" label="Shared Room Available"             icon={FiUsers}      checked={formData.sharedRoomAvailable} />
                <Toggle id="allowsSoloTravelers"  label="Allows Solo Travelers (Roommate)" icon={FaUserFriends} checked={formData.allowsSoloTravelers} />
                <Toggle id="verifiedPilgrimHost"  label="Verified Pilgrim Host"            icon={FaShieldAlt}  checked={formData.verifiedPilgrimHost} />
              </div>
              {formData.sharedRoomAvailable && (
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-sm font-medium text-gray-700 mb-2">Total Beds</label><input type="number" id="totalBeds" min="1" value={formData.totalBeds} onChange={handleChange} className={inputCls} /></div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-2">Available Beds</label><input type="number" id="availableBeds" min="0" value={formData.availableBeds} onChange={handleChange} className={inputCls} /></div>
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pilgrim Group Type</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[{ value: 'family', label: '👨‍👩‍👧 Family' }, { value: 'solo', label: '🧍 Solo' }, { value: 'group', label: '👥 Group' }, { value: 'mixed', label: '🔀 Mixed' }].map(g => (
                    <label key={g.value} className="cursor-pointer">
                      <input type="radio" name="pilgrimGroupType" value={g.value} checked={formData.pilgrimGroupType === g.value} onChange={() => setFormData(p => ({ ...p, pilgrimGroupType: g.value }))} className="hidden" />
                      <div className={`p-3 rounded-xl border-2 text-center text-sm font-medium transition-all ${formData.pilgrimGroupType === g.value ? 'border-orange-500 bg-orange-50 text-orange-600' : 'border-gray-200 text-gray-600 hover:border-orange-200'}`}>{g.label}</div>
                    </label>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ── LOCATION ── */}
          {activeSection === 'location' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur rounded-3xl shadow-xl p-6 md:p-8 space-y-5">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2"><FiMap className="text-orange-500" /> Location & Offline Map</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-2">Latitude</label><input type="number" id="latitude" step="any" value={formData.latitude} onChange={handleChange} className={inputCls} placeholder="e.g. 25.4358" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-2">Longitude</label><input type="number" id="longitude" step="any" value={formData.longitude} onChange={handleChange} className={inputCls} placeholder="e.g. 81.8463" /></div>
              </div>
              {formData.latitude && formData.longitude && (
                <div className="bg-green-50 rounded-xl p-4 border border-green-100 text-sm text-green-700 flex items-center gap-2">
                  <FiMap /> GPS set — pilgrims can download offline map directions during Kumbh
                </div>
              )}
            </motion.div>
          )}

          {/* Nav buttons */}
          <div className="flex justify-between mt-6 gap-4">
            <button type="button" onClick={goPrev} disabled={navIdx === 0}
              className="px-6 py-3 border-2 border-orange-500 text-orange-500 rounded-xl font-semibold hover:bg-orange-50 transition-all disabled:opacity-30">
              ← Previous
            </button>
            {navIdx < SECTIONS.length - 1 ? (
              <button type="button" onClick={goNext} className="px-6 py-3 bg-orange-500 text-white rounded-xl font-semibold shadow-lg hover:bg-orange-600 transition-all">Next →</button>
            ) : (
              <button type="submit" disabled={loading || uploading}
                className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg disabled:opacity-50 flex items-center justify-center gap-2">
                {loading ? <><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> Creating…</> : <><FiCheckCircle /> Create Listing</>}
              </button>
            )}
          </div>

          <AnimatePresence>
            {error && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4 p-4 bg-red-100 text-red-700 rounded-xl flex items-center gap-2">
                <FiAlertCircle /> {error}
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </div>
  );
}