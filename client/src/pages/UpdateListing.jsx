import { useEffect, useState } from 'react';
import {
  getDownloadURL, getStorage, ref, uploadBytesResumable,
} from 'firebase/storage';
import { app } from '../firebase';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiUpload, FiTrash2, FiHome, FiMapPin, FiFileText,
  FiDollarSign, FiImage, FiCheckCircle, FiAlertCircle,
  FiPlus, FiTag, FiPercent, FiUsers, FiWifi, FiMap,
} from 'react-icons/fi';
import {
  FaBed, FaBath, FaRupeeSign, FaCar, FaCouch,
  FaLeaf, FaPray, FaWater, FaShieldAlt, FaUserFriends,
} from 'react-icons/fa';

export default function UpdateListing() {
  const { currentUser } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const params = useParams();
  const [files, setFiles] = useState([]);
  const [formData, setFormData] = useState({
    imageUrls: [], name: '', description: '', address: '',
    type: 'rent', bedrooms: 1, bathrooms: 1, regularPrice: 500,
    discountPrice: 0, offer: false, parking: false, furnished: false,
    nearGanga: false, pureVegetarian: false, nearTemple: false, distanceFromGhat: '',
    pricePerNight: '', weeklyDiscount: 0, monthlyDiscount: 0, budgetCategory: 'mid', peacefulArea: false,
    sharedRoomAvailable: false, totalBeds: '', availableBeds: '', verifiedPilgrimHost: false,
    allowsSoloTravelers: false, pilgrimGroupType: 'mixed',
    latitude: '', longitude: '',
    authorityVerified: false, registrationNumber: '', availabilityStatus: 'available',
    tags: [], tagInput: '',
  });
  const [imageUploadError, setImageUploadError] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [activeSection, setActiveSection] = useState('images');

  useEffect(() => {
    const fetchListing = async () => {
      const res = await fetch(`/api/listing/get/${params.listingId}`);
      const data = await res.json();
      if (data.success === false) { setError(data.message); return; }
      setFormData({ ...data, tagInput: '', distanceFromGhat: data.distanceFromGhat ?? '', pricePerNight: data.pricePerNight ?? '', totalBeds: data.totalBeds ?? '', availableBeds: data.availableBeds ?? '', latitude: data.latitude ?? '', longitude: data.longitude ?? '' });
    };
    fetchListing();
  }, [params.listingId]);

  const sections = [
    { id: 'images', label: 'Images', icon: FiImage },
    { id: 'basic', label: 'Basic Info', icon: FiHome },
    { id: 'ritual', label: 'Ritual', icon: FaPray },
    { id: 'budget', label: 'Budget', icon: FaRupeeSign },
    { id: 'shared', label: 'Shared', icon: FiUsers },
    { id: 'location', label: 'Location', icon: FiMapPin },
  ];

  const handleImageSubmit = () => {
    if (files.length > 0 && files.length + formData.imageUrls.length < 7) {
      setUploading(true);
      setImageUploadError(false);
      Promise.all(files.map((f, i) => storeImage(f, i)))
        .then((urls) => {
          setFormData({ ...formData, imageUrls: formData.imageUrls.concat(urls) });
          setUploading(false); setFiles([]); setUploadProgress({});
          setSuccessMessage('Images uploaded!');
          setTimeout(() => setSuccessMessage(''), 3000);
        })
        .catch(() => { setImageUploadError('Upload failed (2mb max)'); setUploading(false); setUploadProgress({}); });
    } else { setImageUploadError('You can only upload 6 images per listing'); }
  };

  const storeImage = async (file, index) =>
    new Promise((resolve, reject) => {
      const storage = getStorage(app);
      const storageRef = ref(storage, `listings/${Date.now()}-${file.name}`);
      const task = uploadBytesResumable(storageRef, file);
      task.on('state_changed', (s) => setUploadProgress(p => ({ ...p, [index]: Math.round((s.bytesTransferred / s.totalBytes) * 100) })), reject, () => getDownloadURL(task.snapshot.ref).then(resolve));
    });

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    if (id === 'sale' || id === 'rent') return setFormData({ ...formData, type: id });
    if (type === 'checkbox') { const d = { ...formData, [id]: checked }; if (id === 'offer' && !checked) d.discountPrice = 0; return setFormData(d); }
    if (type === 'number') return setFormData({ ...formData, [id]: Number(value) });
    setFormData({ ...formData, [id]: value });
  };

  const handleAddTag = (e) => { e.preventDefault(); const tag = formData.tagInput.trim().toLowerCase(); if (tag && !formData.tags.includes(tag)) setFormData({ ...formData, tags: [...formData.tags, tag], tagInput: '' }); };
  const handleRemoveTag = (tag) => setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.imageUrls.length < 1) return setError('Upload at least one image');
    if (+formData.regularPrice < +formData.discountPrice) return setError('Discount must be less than regular price');
    setLoading(true); setError(false);
    const { tagInput, ...rest } = formData;
    const body = { ...rest, userRef: currentUser._id, regularPrice: +formData.regularPrice, discountPrice: +formData.discountPrice, bedrooms: +formData.bedrooms, bathrooms: +formData.bathrooms, distanceFromGhat: formData.distanceFromGhat !== '' ? +formData.distanceFromGhat : null, pricePerNight: formData.pricePerNight !== '' ? +formData.pricePerNight : null, weeklyDiscount: +formData.weeklyDiscount, monthlyDiscount: +formData.monthlyDiscount, totalBeds: formData.totalBeds !== '' ? +formData.totalBeds : null, availableBeds: formData.availableBeds !== '' ? +formData.availableBeds : null, latitude: formData.latitude !== '' ? +formData.latitude : null, longitude: formData.longitude !== '' ? +formData.longitude : null };
    try {
      const res = await fetch(`/api/listing/update/${params.listingId}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const data = await res.json();
      setLoading(false);
      if (!res.ok) return setError(data.message || 'Update failed');
      setSuccessMessage('Listing updated!');
      setTimeout(() => navigate(`/listing/${data._id}`), 1500);
    } catch (err) { setError(err.message); setLoading(false); }
  };

  const inputClass = 'w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all text-gray-800';
  const CheckToggle = ({ id, label, icon: Icon, checked }) => (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <input type="checkbox" id={id} checked={checked} onChange={handleChange} className="hidden" />
      <div className={`w-10 h-6 rounded-full transition-colors relative ${checked ? 'bg-orange-500' : 'bg-gray-300'}`}>
        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${checked ? 'translate-x-5' : 'translate-x-1'}`} />
      </div>
      {Icon && <Icon className={checked ? 'text-orange-500' : 'text-gray-400'} />}
      <span className="text-sm text-gray-700 font-medium">{label}</span>
    </label>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 py-8 px-4">
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Update <span className="text-orange-500">Listing</span></h1>
          <p className="text-gray-600">Edit your Nest Finder property listing</p>
        </motion.div>

        <div className="flex overflow-x-auto gap-2 pb-3 mb-6">
          {sections.map(s => (
            <button key={s.id} onClick={() => setActiveSection(s.id)} className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${activeSection === s.id ? 'bg-orange-500 text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-orange-50'}`}>
              <s.icon className="text-xs" /> {s.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            {activeSection === 'images' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 md:p-8 border border-white/20">
                <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-4"><FiImage className="text-orange-500" /> Property Images</h2>
                <div className="flex flex-col sm:flex-row gap-3 mb-4">
                  <div className="flex-1">
                    <input type="file" multiple accept="image/*" onChange={(e) => setFiles(Array.from(e.target.files))} className="hidden" id="file-upload" />
                    <label htmlFor="file-upload" className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-orange-50 border-2 border-orange-200 border-dashed rounded-xl text-orange-600 hover:bg-orange-100 transition-colors cursor-pointer">
                      <FiUpload /> <span>Choose Images ({files.length} selected)</span>
                    </label>
                  </div>
                  <button type="button" disabled={uploading || files.length === 0} onClick={handleImageSubmit} className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-semibold shadow-lg disabled:opacity-50 flex items-center gap-2">
                    <FiPlus /> Upload
                  </button>
                </div>
                {imageUploadError && <p className="text-red-500 text-sm mb-2"><FiAlertCircle className="inline mr-1" />{imageUploadError}</p>}
                {successMessage && <p className="text-green-500 text-sm mb-2"><FiCheckCircle className="inline mr-1" />{successMessage}</p>}
                {formData.imageUrls.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {formData.imageUrls.map((url, i) => (
                      <div key={url} className="relative group rounded-xl overflow-hidden shadow-lg">
                        <img src={url} alt={`Listing ${i + 1}`} className="w-full h-32 object-cover" />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <button type="button" onClick={() => setFormData({ ...formData, imageUrls: formData.imageUrls.filter((_, j) => j !== i) })} className="p-2 bg-red-500 rounded-full text-white"><FiTrash2 /></button>
                        </div>
                        <span className="absolute top-2 left-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full">{i + 1}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeSection === 'basic' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 md:p-8 border border-white/20 space-y-4">
                <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-2"><FiHome className="text-orange-500" /> Basic Information</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="relative"><FiHome className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="text" id="name" placeholder="Property Name" required maxLength="62" minLength="10" value={formData.name} onChange={handleChange} className={`${inputClass} pl-10`} /></div>
                  <div className="relative"><FiMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="text" id="address" placeholder="Address" required value={formData.address} onChange={handleChange} className={`${inputClass} pl-10`} /></div>
                </div>
                <div className="relative"><FiFileText className="absolute left-3 top-4 text-gray-400" /><textarea id="description" placeholder="Description" required rows="4" value={formData.description} onChange={handleChange} className={`${inputClass} pl-10 resize-none`} /></div>
                <div className="flex gap-4">
                  {['rent', 'sale'].map(t => (
                    <label key={t} className="flex-1">
                      <input type="checkbox" id={t} checked={formData.type === t} onChange={handleChange} className="hidden" />
                      <div className={`p-4 rounded-xl border-2 cursor-pointer text-center transition-all ${formData.type === t ? 'border-orange-500 bg-orange-50 text-orange-600' : 'border-gray-200 text-gray-700 hover:border-orange-200'}`}><span className="font-semibold capitalize">{t}</span></div>
                    </label>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative"><FaBed className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="number" id="bedrooms" min="1" required value={formData.bedrooms} onChange={handleChange} className={`${inputClass} pl-10`} placeholder="Bedrooms" /></div>
                  <div className="relative"><FaBath className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="number" id="bathrooms" min="1" required value={formData.bathrooms} onChange={handleChange} className={`${inputClass} pl-10`} placeholder="Bathrooms" /></div>
                </div>
                <div className="flex flex-wrap gap-4">
                  <CheckToggle id="parking" label="Parking" icon={FaCar} checked={formData.parking} />
                  <CheckToggle id="furnished" label="Furnished" icon={FaCouch} checked={formData.furnished} />
                  <CheckToggle id="offer" label="Special Offer" icon={FiTag} checked={formData.offer} />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="relative"><FaRupeeSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="number" id="regularPrice" required value={formData.regularPrice} onChange={handleChange} className={`${inputClass} pl-10`} placeholder="Regular Price / month" /></div>
                  <div className="relative"><FiPercent className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="number" id="discountPrice" required value={formData.discountPrice} onChange={handleChange} disabled={!formData.offer} className={`${inputClass} pl-10 ${!formData.offer ? 'opacity-50 cursor-not-allowed' : ''}`} placeholder="Discount Price" /></div>
                </div>
                <div><label className="block text-sm font-medium text-gray-700 mb-2">Availability Status</label><select id="availabilityStatus" value={formData.availabilityStatus} onChange={handleChange} className={inputClass}><option value="available">Available</option><option value="limited">Limited Spots</option><option value="booked">Fully Booked</option></select></div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                  <div className="flex gap-2"><input type="text" id="tagInput" value={formData.tagInput} onChange={handleChange} placeholder="e.g. kumbh, sangam..." className={`${inputClass} flex-1`} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddTag(e); } }} /><button type="button" onClick={handleAddTag} className="px-4 py-3 bg-orange-500 text-white rounded-xl font-semibold">Add</button></div>
                  <div className="flex flex-wrap gap-2 mt-2">{formData.tags.map(tag => (<span key={tag} className="flex items-center gap-1 bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">#{tag}<button type="button" onClick={() => handleRemoveTag(tag)} className="ml-1 hover:text-red-500"><FiTrash2 className="text-xs" /></button></span>))}</div>
                </div>
              </motion.div>
            )}

            {activeSection === 'ritual' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 md:p-8 border border-white/20 space-y-6">
                <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2"><FaPray className="text-orange-500" /> Ritual-Friendly Stay</h2>
                <div className="bg-orange-50 rounded-2xl p-4 space-y-4">
                  <CheckToggle id="nearGanga" label="Near Ganga / Sangam area" icon={FaWater} checked={formData.nearGanga} />
                  <CheckToggle id="nearTemple" label="Near Temple / Ghat" checked={formData.nearTemple} />
                  <CheckToggle id="pureVegetarian" label="Pure Vegetarian Kitchen Only" icon={FaLeaf} checked={formData.pureVegetarian} />
                  <CheckToggle id="peacefulArea" label="Peaceful / Quiet Area" checked={formData.peacefulArea} />
                </div>
                <div><label className="block text-sm font-medium text-gray-700 mb-2">Distance from nearest Ghat (km)</label><input type="number" id="distanceFromGhat" min="0" step="0.1" value={formData.distanceFromGhat} onChange={handleChange} className={inputClass} placeholder="e.g. 0.5" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-2">Authority Registration Number</label><div className="relative"><FaShieldAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="text" id="registrationNumber" value={formData.registrationNumber} onChange={handleChange} className={`${inputClass} pl-10`} placeholder="Govt. registration number" /></div></div>
                <CheckToggle id="authorityVerified" label="Authority Verified Listing" icon={FaShieldAlt} checked={formData.authorityVerified} />
              </motion.div>
            )}

            {activeSection === 'budget' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 md:p-8 border border-white/20 space-y-6">
                <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2"><FaRupeeSign className="text-orange-500" /> Dynamic Budget Optimizer</h2>
                <div><label className="block text-sm font-medium text-gray-700 mb-2">Budget Category</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[{ value: 'budget', label: '💰 Budget' }, { value: 'mid', label: '🏠 Mid-Range' }, { value: 'premium', label: '⭐ Premium' }].map(cat => (
                      <label key={cat.value} className="cursor-pointer"><input type="radio" name="budgetCategory" value={cat.value} checked={formData.budgetCategory === cat.value} onChange={() => setFormData({ ...formData, budgetCategory: cat.value })} className="hidden" />
                        <div className={`p-3 rounded-xl border-2 text-center text-sm font-semibold transition-all ${formData.budgetCategory === cat.value ? 'border-orange-500 bg-orange-50 text-orange-600' : 'border-gray-200 text-gray-700 hover:border-orange-200'}`}>{cat.label}</div>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <div><label className="block text-sm font-medium text-gray-700 mb-2">Price Per Night (₹)</label><input type="number" id="pricePerNight" min="0" value={formData.pricePerNight} onChange={handleChange} className={inputClass} placeholder="Optional" /></div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-2">Weekly Discount (%)</label><input type="number" id="weeklyDiscount" min="0" max="90" value={formData.weeklyDiscount} onChange={handleChange} className={inputClass} /></div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-2">Monthly Discount (%)</label><input type="number" id="monthlyDiscount" min="0" max="90" value={formData.monthlyDiscount} onChange={handleChange} className={inputClass} /></div>
                </div>
              </motion.div>
            )}

            {activeSection === 'shared' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 md:p-8 border border-white/20 space-y-6">
                <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2"><FiUsers className="text-orange-500" /> Shared Pilgrim Booking</h2>
                <div className="bg-blue-50 rounded-2xl p-4 space-y-4">
                  <CheckToggle id="sharedRoomAvailable" label="Shared Room Available" icon={FiUsers} checked={formData.sharedRoomAvailable} />
                  <CheckToggle id="allowsSoloTravelers" label="Allows Solo Travelers" icon={FaUserFriends} checked={formData.allowsSoloTravelers} />
                  <CheckToggle id="verifiedPilgrimHost" label="Verified Pilgrim Host" icon={FaShieldAlt} checked={formData.verifiedPilgrimHost} />
                </div>
                {formData.sharedRoomAvailable && (
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="block text-sm font-medium text-gray-700 mb-2">Total Beds</label><input type="number" id="totalBeds" min="1" value={formData.totalBeds} onChange={handleChange} className={inputClass} /></div>
                    <div><label className="block text-sm font-medium text-gray-700 mb-2">Available Beds</label><input type="number" id="availableBeds" min="0" value={formData.availableBeds} onChange={handleChange} className={inputClass} /></div>
                  </div>
                )}
                <div><label className="block text-sm font-medium text-gray-700 mb-2">Pilgrim Group Type</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[{ value: 'family', label: '👨‍👩‍👧 Family' }, { value: 'solo', label: '🧍 Solo' }, { value: 'group', label: '👥 Group' }, { value: 'mixed', label: '🔀 Mixed' }].map(g => (
                      <label key={g.value} className="cursor-pointer"><input type="radio" name="pilgrimGroupType" value={g.value} checked={formData.pilgrimGroupType === g.value} onChange={() => setFormData({ ...formData, pilgrimGroupType: g.value })} className="hidden" />
                        <div className={`p-3 rounded-xl border-2 text-center text-sm font-medium transition-all ${formData.pilgrimGroupType === g.value ? 'border-orange-500 bg-orange-50 text-orange-600' : 'border-gray-200 text-gray-700 hover:border-orange-200'}`}>{g.label}</div>
                      </label>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeSection === 'location' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 md:p-8 border border-white/20 space-y-6">
                <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2"><FiMap className="text-orange-500" /> Location & Offline Map</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div><label className="block text-sm font-medium text-gray-700 mb-2">Latitude</label><input type="number" id="latitude" step="any" value={formData.latitude} onChange={handleChange} className={inputClass} placeholder="e.g. 25.4358" /></div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-2">Longitude</label><input type="number" id="longitude" step="any" value={formData.longitude} onChange={handleChange} className={inputClass} placeholder="e.g. 81.8463" /></div>
                </div>
                <div className="bg-orange-50 rounded-xl p-4 border border-orange-100"><p className="text-sm text-orange-700 flex items-center gap-2"><FiWifi /> Offline Mode Support</p><p className="text-xs text-orange-600 mt-1">GPS coordinates let pilgrims download maps for offline navigation during Kumbh.</p></div>
              </motion.div>
            )}
          </div>

          <div className="flex justify-between mt-6 gap-4">
            <button type="button" onClick={() => { const idx = sections.findIndex(s => s.id === activeSection); if (idx > 0) setActiveSection(sections[idx - 1].id); }} disabled={activeSection === sections[0].id} className="px-6 py-3 border-2 border-orange-500 text-orange-500 rounded-xl font-semibold hover:bg-orange-50 transition-all disabled:opacity-30">← Previous</button>
            {activeSection !== sections[sections.length - 1].id ? (
              <button type="button" onClick={() => { const idx = sections.findIndex(s => s.id === activeSection); setActiveSection(sections[idx + 1].id); }} className="px-6 py-3 bg-orange-500 text-white rounded-xl font-semibold shadow-lg hover:bg-orange-600 transition-all">Next →</button>
            ) : (
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={loading || uploading} className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                {loading ? <><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> Updating...</> : <><FiCheckCircle /> Update Listing</>}
              </motion.button>
            )}
          </div>

          <AnimatePresence>
            {error && <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 p-4 bg-red-100 text-red-700 rounded-xl flex items-center gap-2"><FiAlertCircle /> {error}</motion.div>}
          </AnimatePresence>
        </form>
      </div>
    </div>
  );
}
