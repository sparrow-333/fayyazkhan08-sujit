// import { useSelector, useDispatch } from 'react-redux';
// import { useRef, useState, useEffect } from 'react';
// import { getDownloadURL, getStorage, ref, uploadBytesResumable } from 'firebase/storage';
// import { app } from '../firebase';
// import {
//   updateUserStart,
//   updateUserSuccess,
//   updateUserFailure,
//   deleteUserStart,
//   deleteUserSuccess,
//   deleteUserFailure,
//   signOutUserStart,
// } from '../redux/user/userSlice';
// import { Link, useNavigate } from 'react-router-dom';
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   FiUser, 
//   FiMail, 
//   FiLock, 
//   FiTrash2, 
//   FiLogOut, 
//   FiHome,
//   FiEdit,
//   FiPlus,
//   FiCheckCircle,
//   FiAlertCircle,
//   FiEye,
//   FiMapPin,
//   FiCalendar,
//   FiDollarSign,
//   FiImage
// } from 'react-icons/fi';
// import { FaCamera, FaRupeeSign, FaBed, FaBath, FaCar, FaCouch } from 'react-icons/fa';

// export default function Profile() {
//   const { currentUser, loading, error } = useSelector((state) => state.user);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const fileRef = useRef();

//   const [file, setFile] = useState();
//   const [formData, setFormData] = useState({});
//   const [filePerc, setFilePerc] = useState(0);
//   const [fileError, setFileError] = useState(false);
//   const [updateSuccess, setUpdateSuccess] = useState(false);
//   const [userListings, setUserListings] = useState([]);
//   const [listingError, setListingError] = useState(false);
//   const [activeTab, setActiveTab] = useState('profile');
//   const [deleteLoading, setDeleteLoading] = useState(false);
//   const [listingDeleteId, setListingDeleteId] = useState(null);

//   useEffect(() => {
//     if (file) uploadFile(file);
//   }, [file]);

//   const uploadFile = (file) => {
//     const storage = getStorage(app);
//     const fileName = `${Date.now()}-${file.name}`;
//     const storageRef = ref(storage, `avatars/${fileName}`);
//     const uploadTask = uploadBytesResumable(storageRef, file);

//     uploadTask.on(
//       'state_changed',
//       (snapshot) => {
//         const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
//         setFilePerc(Math.round(progress));
//       },
//       (error) => {
//         console.error('Upload error:', error);
//         setFileError(true);
//       },
//       () => {
//         getDownloadURL(uploadTask.snapshot.ref).then((url) => {
//           setFormData((prev) => ({ ...prev, avatar: url }));
//         });
//       }
//     );
//   };

//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.id]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       dispatch(updateUserStart());
//       const res = await fetch(`/api/user/update/${currentUser._id}`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formData),
//       });
//       const data = await res.json();
//       if (data.success === false)
//         return dispatch(updateUserFailure(data.message));

//       dispatch(updateUserSuccess(data));
//       setUpdateSuccess(true);
//       setTimeout(() => setUpdateSuccess(false), 3000);
//     } catch (err) {
//       dispatch(updateUserFailure(err.message));
//     }
//   };

//   const handleDelete = async () => {
//     if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
//       try {
//         dispatch(deleteUserStart());
//         const res = await fetch(`/api/user/delete/${currentUser._id}`, {
//           method: 'DELETE',
//         });
//         const data = await res.json();
//         if (data.success === false)
//           return dispatch(deleteUserFailure(data.message));
//         dispatch(deleteUserSuccess(data));
//         navigate('/');
//       } catch (err) {
//         dispatch(deleteUserFailure(err.message));
//       }
//     }
//   };

//   const handleSignOut = async () => {
//     try {
//       dispatch(signOutUserStart());
//       const res = await fetch('/api/auth/signout', { method: 'GET' });
//       const data = await res.json();
//       if (data.success === false) return;
//       dispatch(deleteUserSuccess(data));
//       navigate('/');
//     } catch (err) {
//       console.error('Sign out error:', err);
//     }
//   };

//   const fetchListings = async () => {
//     try {
//       setListingError(false);
//       const res = await fetch(`/api/user/listings`, {
//         credentials: 'include'
//       });
//       const data = await res.json();
//       if (data.success === false) return setListingError(true);
//       setUserListings(data);
//     } catch {
//       setListingError(true);
//     }
//   };

//   const deleteListing = async (id) => {
//     if (window.confirm('Are you sure you want to delete this listing?')) {
//       try {
//         setListingDeleteId(id);
//         setDeleteLoading(true);
//         const res = await fetch(`/api/listing/delete/${id}`, { 
//           method: 'DELETE' 
//         });
//         const data = await res.json();
//         if (data.success === false) {
//           console.log(data.message);
//           return;
//         }
//         setUserListings((prev) => prev.filter((item) => item._id !== id));
//       } catch (error) {
//         console.log(error.message);
//       } finally {
//         setDeleteLoading(false);
//         setListingDeleteId(null);
//       }
//     }
//   };

//   // Helper function to safely format price
//   const formatPrice = (price) => {
//     if (!price && price !== 0) return '0';
//     return price.toLocaleString('en-IN');
//   };

//   const fadeInUp = {
//     initial: { opacity: 0, y: 30 },
//     animate: { opacity: 1, y: 0 },
//     exit: { opacity: 0, y: -30 },
//     transition: { duration: 0.5 }
//   };

//   const staggerContainer = {
//     animate: {
//       transition: {
//         staggerChildren: 0.1
//       }
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 py-8 px-4">
//       {/* Animated Background */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
//         <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
//         <div className="absolute top-40 left-40 w-80 h-80 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
//       </div>

//       <div className="max-w-4xl mx-auto relative z-10">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: -50 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-8"
//         >
//           <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
//             Your <span className="text-orange-500">Profile</span>
//           </h1>
//           <p className="text-gray-600">Manage your account and properties</p>
//         </motion.div>

//         {/* Profile Tabs */}
//         <div className="flex justify-center gap-4 mb-8">
//           <motion.button
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             onClick={() => setActiveTab('profile')}
//             className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
//               activeTab === 'profile'
//                 ? 'bg-orange-500 text-white shadow-lg'
//                 : 'bg-white text-gray-600 hover:bg-orange-100'
//             }`}
//           >
//             Profile Settings
//           </motion.button>
//           <motion.button
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             onClick={() => {
//               setActiveTab('listings');
//               fetchListings();
//             }}
//             className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
//               activeTab === 'listings'
//                 ? 'bg-orange-500 text-white shadow-lg'
//                 : 'bg-white text-gray-600 hover:bg-orange-100'
//             }`}
//           >
//             My Listings
//           </motion.button>
//         </div>

//         <AnimatePresence mode="wait">
//           {activeTab === 'profile' && (
//             <motion.div
//               key="profile"
//               variants={fadeInUp}
//               initial="initial"
//               animate="animate"
//               exit="exit"
//               className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 md:p-8 border border-white/20"
//             >
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 {/* Avatar Upload */}
//                 <div className="flex flex-col items-center">
//                   <div className="relative group">
//                     <motion.div
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                       className="relative"
//                     >
//                       <img
//                         src={formData.avatar || currentUser.avatar || 'https://via.placeholder.com/150'}
//                         alt="profile"
//                         className="h-28 w-28 rounded-full object-cover ring-4 ring-orange-500 shadow-xl"
//                       />
//                       <div
//                         onClick={() => fileRef.current.click()}
//                         className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
//                       >
//                         <FaCamera className="text-white text-2xl" />
//                       </div>
//                     </motion.div>
//                     <input
//                       type="file"
//                       hidden
//                       ref={fileRef}
//                       accept="image/*"
//                       onChange={(e) => setFile(e.target.files[0])}
//                     />
//                   </div>

//                   {/* Upload Progress */}
//                   <AnimatePresence>
//                     {filePerc > 0 && filePerc < 100 && (
//                       <motion.div
//                         initial={{ opacity: 0, y: 10 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0 }}
//                         className="mt-4 flex items-center gap-2"
//                       >
//                         <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
//                           <motion.div
//                             initial={{ width: 0 }}
//                             animate={{ width: `${filePerc}%` }}
//                             className="h-full bg-orange-500"
//                           />
//                         </div>
//                         <span className="text-sm text-gray-600">{filePerc}%</span>
//                       </motion.div>
//                     )}
//                   </AnimatePresence>

//                   {fileError && (
//                     <motion.p
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: 1 }}
//                       className="mt-2 text-sm text-red-500 flex items-center gap-1"
//                     >
//                       <FiAlertCircle /> Upload failed. Please try again.
//                     </motion.p>
//                   )}

//                   {filePerc === 100 && (
//                     <motion.p
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: 1 }}
//                       className="mt-2 text-sm text-green-500 flex items-center gap-1"
//                     >
//                       <FiCheckCircle /> Upload complete!
//                     </motion.p>
//                   )}
//                 </div>

//                 {/* Form Fields */}
//                 <div className="space-y-4">
//                   <div className="relative">
//                     <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                     <input
//                       defaultValue={currentUser.username}
//                       id="username"
//                       placeholder="Username"
//                       className="w-full pl-10 pr-4 py-3 text-gray-800  bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
//                       onChange={handleChange}
//                     />
//                   </div>

//                   <div className="relative">
//                     <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                     <input
//                       defaultValue={currentUser.email}
//                       id="email"
//                       placeholder="Email"
//                       className="w-full pl-10 pr-4 py-3 text-gray-800 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
//                       onChange={handleChange}
//                     />
//                   </div>

//                   <div className="relative">
//                     <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                     <input
//                       id="password"
//                       type="password"
//                       placeholder="New Password (leave blank to keep current)"
//                       className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
//                       onChange={handleChange}
//                     />
//                   </div>
//                 </div>

//                 {/* Action Buttons */}
//                 <div className="space-y-3">
//                   <motion.button
//                     whileHover={{ scale: 1.02 }}
//                     whileTap={{ scale: 0.98 }}
//                     disabled={loading}
//                     type="submit"
//                     className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
//                   >
//                     {loading ? 'Updating...' : 'Update Profile'}
//                   </motion.button>

//                   <Link to="/create-listing">
//                     <motion.button
//                       whileHover={{ scale: 1.02 }}
//                       whileTap={{ scale: 0.98 }}
//                       type="button"
//                       className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
//                     >
//                       <FiPlus /> Create New Listing
//                     </motion.button>
//                   </Link>
//                 </div>

//                 {/* Danger Zone */}
//                 <div className="border-t border-gray-200 pt-6">
//                   <h3 className="text-lg font-semibold text-gray-700 mb-4">Account Actions</h3>
//                   <div className="flex flex-col sm:flex-row gap-3">
//                     <motion.button
//                       whileHover={{ scale: 1.02 }}
//                       whileTap={{ scale: 0.98 }}
//                       onClick={handleDelete}
//                       className="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-600 py-3 rounded-xl border border-red-200 hover:bg-red-100 transition-all"
//                     >
//                       <FiTrash2 /> Delete Account
//                     </motion.button>
//                     <motion.button
//                       whileHover={{ scale: 1.02 }}
//                       whileTap={{ scale: 0.98 }}
//                       onClick={handleSignOut}
//                       className="flex-1 flex items-center justify-center gap-2 bg-orange-50 text-orange-600 py-3 rounded-xl border border-orange-200 hover:bg-orange-100 transition-all"
//                     >
//                       <FiLogOut /> Sign Out
//                     </motion.button>
//                   </div>
//                 </div>

//                 {/* Success/Error Messages */}
//                 <AnimatePresence>
//                   {updateSuccess && (
//                     <motion.div
//                       initial={{ opacity: 0, y: 10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0 }}
//                       className="p-3 bg-green-100 text-green-700 rounded-lg flex items-center gap-2"
//                     >
//                       <FiCheckCircle /> Profile updated successfully!
//                     </motion.div>
//                   )}

//                   {error && (
//                     <motion.div
//                       initial={{ opacity: 0, y: 10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0 }}
//                       className="p-3 bg-red-100 text-red-700 rounded-lg flex items-center gap-2"
//                     >
//                       <FiAlertCircle /> {error}
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </form>
//             </motion.div>
//           )}

//           {activeTab === 'listings' && (
//             <motion.div
//               key="listings"
//               variants={fadeInUp}
//               initial="initial"
//               animate="animate"
//               exit="exit"
//               className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 md:p-8 border border-white/20"
//             >
//               <div className="flex justify-between items-center mb-6">
//                 <h2 className="text-2xl font-bold text-gray-800">My Properties</h2>
//                 <Link to="/create-listing">
//                   <motion.button
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
//                   >
//                     <FiPlus /> Add New
//                   </motion.button>
//                 </Link>
//               </div>

//               {listingError && (
//                 <div className="p-4 bg-red-100 text-red-700 rounded-lg flex items-center gap-2 mb-4">
//                   <FiAlertCircle /> Failed to load listings
//                 </div>
//               )}

//               {userListings.length === 0 ? (
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   className="text-center py-12"
//                 >
//                   <FiHome className="text-6xl text-gray-300 mx-auto mb-4" />
//                   <p className="text-gray-500 mb-4">You haven't created any listings yet</p>
//                   <Link to="/create-listing">
//                     <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition inline-flex items-center gap-2">
//                       <FiPlus /> Create Your First Listing
//                     </button>
//                   </Link>
//                 </motion.div>
//               ) : (
//                 <motion.div
//                   variants={staggerContainer}
//                   initial="initial"
//                   animate="animate"
//                   className="space-y-4"
//                 >
//                   {userListings.map((listing) => (
//                     <motion.div
//                       key={listing._id}
//                       variants={{
//                         initial: { opacity: 0, x: -20 },
//                         animate: { opacity: 1, x: 0 }
//                       }}
//                       className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all"
//                     >
//                       <div className="flex flex-col sm:flex-row">
//                         <div className="sm:w-48 h-32 relative overflow-hidden">
//                           <img
//                             src={listing.imageUrls?.[0] || 'https://via.placeholder.com/400x300'}
//                             alt={listing.name || 'Listing'}
//                             className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//                           />
//                           {listing.offer && (
//                             <span className="absolute top-2 left-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
//                               Special Offer
//                             </span>
//                           )}
//                         </div>
                        
//                         <div className="flex-1 p-4">
//                           <div className="flex flex-col sm:flex-row justify-between gap-4">
//                             <div>
//                               <h3 className="font-semibold text-gray-800 mb-1">{listing.name || 'Untitled'}</h3>
//                               <p className="text-sm text-gray-500 flex items-center gap-1 mb-2">
//                                 <FiMapPin className="text-orange-500" />
//                                 {listing.address || 'No address'}
//                               </p>
//                               <div className="flex flex-wrap items-center gap-4 text-sm">
//                                 <span className="text-gray-600 flex items-center gap-1">
//                                   <FiHome /> {listing.bedrooms || 0} beds
//                                 </span>
//                                 <span className="text-gray-600 flex items-center gap-1">
//                                   <FiDollarSign /> ₹{formatPrice(listing.offer ? listing.discountPrice : listing.regularPrice)}
//                                   {listing.type === 'rent' && '/month'}
//                                 </span>
//                                 <span className="text-gray-600 flex items-center gap-1">
//                                   <FiCalendar /> {listing.type || 'N/A'}
//                                 </span>
//                               </div>
//                             </div>
                            
//                             <div className="flex sm:flex-col gap-2 justify-end">
//                               <Link to={`/listing/${listing._id}`}>
//                                 <motion.button
//                                   whileHover={{ scale: 1.05 }}
//                                   whileTap={{ scale: 0.95 }}
//                                   className="flex items-center gap-1 text-blue-600 hover:text-blue-700 px-3 py-1 rounded-lg hover:bg-blue-50 transition w-full"
//                                 >
//                                   <FiEye /> View
//                                 </motion.button>
//                               </Link>
//                               <Link to={`/update-listing/${listing._id}`}>
//                                 <motion.button
//                                   whileHover={{ scale: 1.05 }}
//                                   whileTap={{ scale: 0.95 }}
//                                   className="flex items-center gap-1 text-green-600 hover:text-green-700 px-3 py-1 rounded-lg hover:bg-green-50 transition w-full"
//                                 >
//                                   <FiEdit /> Edit
//                                 </motion.button>
//                               </Link>
//                               <motion.button
//                                 whileHover={{ scale: 1.05 }}
//                                 whileTap={{ scale: 0.95 }}
//                                 onClick={() => deleteListing(listing._id)}
//                                 disabled={deleteLoading && listingDeleteId === listing._id}
//                                 className="flex items-center gap-1 text-red-600 hover:text-red-700 px-3 py-1 rounded-lg hover:bg-red-50 transition w-full disabled:opacity-50"
//                               >
//                                 {deleteLoading && listingDeleteId === listing._id ? '...' : <><FiTrash2 /> Delete</>}
//                               </motion.button>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </motion.div>
//                   ))}
//                 </motion.div>
//               )}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>

//       {/* Custom Animations - Fixed: removed jsx attribute */}
//       <style>{`
//         @keyframes blob {
//           0%, 100% { transform: translate(0, 0) scale(1); }
//           33% { transform: translate(30px, -50px) scale(1.1); }
//           66% { transform: translate(-20px, 20px) scale(0.9); }
//         }
        
//         .animate-blob {
//           animation: blob 7s infinite;
//         }
        
//         .animation-delay-2000 {
//           animation-delay: 2s;
//         }
        
//         .animation-delay-4000 {
//           animation-delay: 4s;
//         }
//       `}</style>
//     </div>
//   );
// }

import { useSelector, useDispatch } from 'react-redux';
import { useRef, useState, useEffect } from 'react';
import { getDownloadURL, getStorage, ref, uploadBytesResumable } from 'firebase/storage';
import { app } from '../firebase';
import {
  updateUserStart,
  updateUserSuccess,
  updateUserFailure,
  deleteUserStart,
  deleteUserSuccess,
  deleteUserFailure,
  signOutUserStart,
} from '../redux/user/userSlice';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiUser, 
  FiMail, 
  FiLock, 
  FiTrash2, 
  FiLogOut, 
  FiHome,
  FiEdit,
  FiPlus,
  FiCheckCircle,
  FiAlertCircle,
  FiEye,
  FiMapPin,
  FiCalendar,
  FiDollarSign,
  FiImage,
  FiFileText,
} from 'react-icons/fi';
import { FaCamera, FaRupeeSign, FaBed, FaBath, FaCar, FaCouch } from 'react-icons/fa';

export default function Profile() {
  const { currentUser, loading, error } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fileRef = useRef();

  const [file, setFile] = useState();
  const [formData, setFormData] = useState({});
  const [filePerc, setFilePerc] = useState(0);
  const [fileError, setFileError] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [userListings, setUserListings] = useState([]);
  const [listingError, setListingError] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [listingDeleteId, setListingDeleteId] = useState(null);

  useEffect(() => {
    if (file) uploadFile(file);
  }, [file]);

  const uploadFile = (file) => {
    const storage = getStorage(app);
    const fileName = `${Date.now()}-${file.name}`;
    const storageRef = ref(storage, `avatars/${fileName}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setFilePerc(Math.round(progress));
      },
      (error) => {
        console.error('Upload error:', error);
        setFileError(true);
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((url) => {
          setFormData((prev) => ({ ...prev, avatar: url }));
        });
      }
    );
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.id]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      dispatch(updateUserStart());
      const res = await fetch(`/api/user/update/${currentUser._id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success === false)
        return dispatch(updateUserFailure(data.message));

      dispatch(updateUserSuccess(data));
      setUpdateSuccess(true);
      setTimeout(() => setUpdateSuccess(false), 3000);
    } catch (err) {
      dispatch(updateUserFailure(err.message));
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      try {
        dispatch(deleteUserStart());
        const res = await fetch(`/api/user/delete/${currentUser._id}`, {
          method: 'DELETE',
        });
        const data = await res.json();
        if (data.success === false)
          return dispatch(deleteUserFailure(data.message));
        dispatch(deleteUserSuccess(data));
        navigate('/');
      } catch (err) {
        dispatch(deleteUserFailure(err.message));
      }
    }
  };

  const handleSignOut = async () => {
    try {
      dispatch(signOutUserStart());
      const res = await fetch('/api/auth/signout', { method: 'GET' });
      const data = await res.json();
      if (data.success === false) return;
      dispatch(deleteUserSuccess(data));
      navigate('/');
    } catch (err) {
      console.error('Sign out error:', err);
    }
  };

  const fetchListings = async () => {
    try {
      setListingError(false);
      const res = await fetch(`/api/user/listings`, {
        credentials: 'include'
      });
      const data = await res.json();
      if (data.success === false) return setListingError(true);
      setUserListings(data);
    } catch {
      setListingError(true);
    }
  };

  const deleteListing = async (id) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      try {
        setListingDeleteId(id);
        setDeleteLoading(true);
        const res = await fetch(`/api/listing/delete/${id}`, { 
          method: 'DELETE' 
        });
        const data = await res.json();
        if (data.success === false) {
          console.log(data.message);
          return;
        }
        setUserListings((prev) => prev.filter((item) => item._id !== id));
      } catch (error) {
        console.log(error.message);
      } finally {
        setDeleteLoading(false);
        setListingDeleteId(null);
      }
    }
  };

  // Helper function to safely format price
  const formatPrice = (price) => {
    if (!price && price !== 0) return '0';
    return price.toLocaleString('en-IN');
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
    transition: { duration: 0.5 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 py-8 px-4">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Your <span className="text-orange-500">Profile</span>
          </h1>
          <p className="text-gray-600">Manage your account and properties</p>
        </motion.div>

        {/* Profile Tabs */}
        <div className="flex justify-center gap-4 mb-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab('profile')}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
              activeTab === 'profile'
                ? 'bg-orange-500 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-orange-100'
            }`}
          >
            Profile Settings
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setActiveTab('listings');
              fetchListings();
            }}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
              activeTab === 'listings'
                ? 'bg-orange-500 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-orange-100'
            }`}
          >
            My Listings
          </motion.button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'profile' && (
            <motion.div
              key="profile"
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              exit="exit"
              className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 md:p-8 border border-white/20"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Avatar Upload */}
                <div className="flex flex-col items-center">
                  <div className="relative group">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="relative"
                    >
                      <img
                        src={formData.avatar || currentUser.avatar || 'https://via.placeholder.com/150'}
                        alt="profile"
                        className="h-28 w-28 rounded-full object-cover ring-4 ring-orange-500 shadow-xl"
                      />
                      <div
                        onClick={() => fileRef.current.click()}
                        className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                      >
                        <FaCamera className="text-white text-2xl" />
                      </div>
                    </motion.div>
                    <input
                      type="file"
                      hidden
                      ref={fileRef}
                      accept="image/*"
                      onChange={(e) => setFile(e.target.files[0])}
                    />
                  </div>

                  {/* Upload Progress */}
                  <AnimatePresence>
                    {filePerc > 0 && filePerc < 100 && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-4 flex items-center gap-2"
                      >
                        <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${filePerc}%` }}
                            className="h-full bg-orange-500"
                          />
                        </div>
                        <span className="text-sm text-gray-600">{filePerc}%</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {fileError && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-2 text-sm text-red-500 flex items-center gap-1"
                    >
                      <FiAlertCircle /> Upload failed. Please try again.
                    </motion.p>
                  )}

                  {filePerc === 100 && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-2 text-sm text-green-500 flex items-center gap-1"
                    >
                      <FiCheckCircle /> Upload complete!
                    </motion.p>
                  )}
                </div>

                {/* Form Fields */}
                <div className="space-y-4">
                  <div className="relative">
                    <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      defaultValue={currentUser.username}
                      id="username"
                      placeholder="Username"
                      className="w-full pl-10 pr-4 py-3 text-gray-800  bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                      onChange={handleChange}
                    />
                  </div>

                  <div className="relative">
                    <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      defaultValue={currentUser.email}
                      id="email"
                      placeholder="Email"
                      className="w-full pl-10 pr-4 py-3 text-gray-800 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                      onChange={handleChange}
                    />
                  </div>

                  <div className="relative">
                    <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      id="password"
                      type="password"
                      placeholder="New Password (leave blank to keep current)"
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={loading}
                    type="submit"
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
                  >
                    {loading ? 'Updating...' : 'Update Profile'}
                  </motion.button>

                  <Link to="/create-listing">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <FiPlus /> Create New Listing
                    </motion.button>
                  </Link>

                  <div className="grid grid-cols-2 gap-3">
                    <Link to="/my-trips">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        <FiCalendar /> My Trips
                      </motion.button>
                    </Link>
                    <Link to="/blog/create">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        <FiEdit /> Write Blog
                      </motion.button>
                    </Link>
                  </div>
                </div>

                {/* Danger Zone */}
                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-semibold text-gray-700 mb-4">Account Actions</h3>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleDelete}
                      className="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-600 py-3 rounded-xl border border-red-200 hover:bg-red-100 transition-all"
                    >
                      <FiTrash2 /> Delete Account
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleSignOut}
                      className="flex-1 flex items-center justify-center gap-2 bg-orange-50 text-orange-600 py-3 rounded-xl border border-orange-200 hover:bg-orange-100 transition-all"
                    >
                      <FiLogOut /> Sign Out
                    </motion.button>
                  </div>
                </div>

                {/* Success/Error Messages */}
                <AnimatePresence>
                  {updateSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-3 bg-green-100 text-green-700 rounded-lg flex items-center gap-2"
                    >
                      <FiCheckCircle /> Profile updated successfully!
                    </motion.div>
                  )}

                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-3 bg-red-100 text-red-700 rounded-lg flex items-center gap-2"
                    >
                      <FiAlertCircle /> {error}
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
          )}

          {activeTab === 'listings' && (
            <motion.div
              key="listings"
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              exit="exit"
              className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 md:p-8 border border-white/20"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">My Properties</h2>
                <Link to="/create-listing">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
                  >
                    <FiPlus /> Add New
                  </motion.button>
                </Link>
              </div>

              {listingError && (
                <div className="p-4 bg-red-100 text-red-700 rounded-lg flex items-center gap-2 mb-4">
                  <FiAlertCircle /> Failed to load listings
                </div>
              )}

              {userListings.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <FiHome className="text-6xl text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 mb-4">You haven't created any listings yet</p>
                  <Link to="/create-listing">
                    <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition inline-flex items-center gap-2">
                      <FiPlus /> Create Your First Listing
                    </button>
                  </Link>
                </motion.div>
              ) : (
                <motion.div
                  variants={staggerContainer}
                  initial="initial"
                  animate="animate"
                  className="space-y-4"
                >
                  {userListings.map((listing) => (
                    <motion.div
                      key={listing._id}
                      variants={{
                        initial: { opacity: 0, x: -20 },
                        animate: { opacity: 1, x: 0 }
                      }}
                      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all"
                    >
                      <div className="flex flex-col sm:flex-row">
                        <div className="sm:w-48 h-32 relative overflow-hidden">
                          <img
                            src={listing.imageUrls?.[0] || 'https://via.placeholder.com/400x300'}
                            alt={listing.name || 'Listing'}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          {listing.offer && (
                            <span className="absolute top-2 left-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
                              Special Offer
                            </span>
                          )}
                        </div>
                        
                        <div className="flex-1 p-4">
                          <div className="flex flex-col sm:flex-row justify-between gap-4">
                            <div>
                              <h3 className="font-semibold text-gray-800 mb-1">{listing.name || 'Untitled'}</h3>
                              <p className="text-sm text-gray-500 flex items-center gap-1 mb-2">
                                <FiMapPin className="text-orange-500" />
                                {listing.address || 'No address'}
                              </p>
                              <div className="flex flex-wrap items-center gap-4 text-sm">
                                <span className="text-gray-600 flex items-center gap-1">
                                  <FiHome /> {listing.bedrooms || 0} beds
                                </span>
                                <span className="text-gray-600 flex items-center gap-1">
                                  <FiDollarSign /> ₹{formatPrice(listing.offer ? listing.discountPrice : listing.regularPrice)}
                                  {listing.type === 'rent' && '/month'}
                                </span>
                                <span className="text-gray-600 flex items-center gap-1">
                                  <FiCalendar /> {listing.type || 'N/A'}
                                </span>
                              </div>
                            </div>
                            
                            <div className="flex sm:flex-col gap-2 justify-end">
                              <Link to={`/listing/${listing._id}`}>
                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  className="flex items-center gap-1 text-blue-600 hover:text-blue-700 px-3 py-1 rounded-lg hover:bg-blue-50 transition w-full"
                                >
                                  <FiEye /> View
                                </motion.button>
                              </Link>
                              <Link to={`/update-listing/${listing._id}`}>
                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  className="flex items-center gap-1 text-green-600 hover:text-green-700 px-3 py-1 rounded-lg hover:bg-green-50 transition w-full"
                                >
                                  <FiEdit /> Edit
                                </motion.button>
                              </Link>
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => deleteListing(listing._id)}
                                disabled={deleteLoading && listingDeleteId === listing._id}
                                className="flex items-center gap-1 text-red-600 hover:text-red-700 px-3 py-1 rounded-lg hover:bg-red-50 transition w-full disabled:opacity-50"
                              >
                                {deleteLoading && listingDeleteId === listing._id ? '...' : <><FiTrash2 /> Delete</>}
                              </motion.button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Custom Animations - Fixed: removed jsx attribute */}
      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}