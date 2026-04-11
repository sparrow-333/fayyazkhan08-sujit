// // import { FaSearch, FaHome, FaInfoCircle, FaUser, FaBars, FaTimes } from 'react-icons/fa';
// // import { Link, useNavigate, useLocation } from 'react-router-dom';
// // import { useSelector } from 'react-redux';
// // import { useEffect, useState } from 'react';
// // import { motion, AnimatePresence } from 'framer-motion';

// // export default function Header() {
// //   const { currentUser } = useSelector((state) => state.user);
// //   const [searchTerm, setSearchTerm] = useState('');
// //   const [isMenuOpen, setIsMenuOpen] = useState(false);
// //   const [isScrolled, setIsScrolled] = useState(false);
// //   const navigate = useNavigate();
// //   const location = useLocation();

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     const urlParams = new URLSearchParams(location.search);
// //     urlParams.set('searchTerm', searchTerm);
// //     navigate(`/search?${urlParams.toString()}`);
// //     setIsMenuOpen(false);
// //   };

// //   useEffect(() => {
// //     const urlParams = new URLSearchParams(location.search);
// //     const searchTermFromUrl = urlParams.get('searchTerm');
// //     if (searchTermFromUrl) {
// //       setSearchTerm(searchTermFromUrl);
// //     }
// //   }, [location.search]);

// //   // Handle scroll effect
// //   useEffect(() => {
// //     const handleScroll = () => {
// //       setIsScrolled(window.scrollY > 20);
// //     };
// //     window.addEventListener('scroll', handleScroll);
// //     return () => window.removeEventListener('scroll', handleScroll);
// //   }, []);

// //   // Close mobile menu on route change
// //   useEffect(() => {
// //     setIsMenuOpen(false);
// //   }, [location.pathname]);

// //   return (
// //     <>
// //       <motion.header 
// //         initial={{ y: -100 }}
// //         animate={{ y: 0 }}
// //         transition={{ duration: 0.5 }}
// //         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
// //           isScrolled 
// //             ? 'bg-white/95 backdrop-blur-lg shadow-lg py-2' 
// //             : 'bg-gradient-to-r from-orange-500/90 to-orange-600/90 backdrop-blur-md py-4'
// //         }`}
// //       >
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6">
// //           <div className="flex justify-between items-center">
            
// //             {/* Logo with Animation */}
// //             <Link to="/" className="relative group">
// //               <motion.div
// //                 whileHover={{ scale: 1.05 }}
// //                 whileTap={{ scale: 0.95 }}
// //               >
// //                 <h1 className="text-2xl sm:text-3xl font-bold">
// //                   <span className={`${
// //                     isScrolled ? 'text-orange-500' : 'text-white'
// //                   }`}>
// //                     Nest
// //                   </span>
// //                   <span className={`${
// //                     isScrolled ? 'text-gray-800' : 'text-orange-100'
// //                   }`}>
// //                     -Finder
// //                   </span>
// //                 </h1>
// //                 <div className={`absolute -bottom-1 left-0 w-0 h-0.5 ${
// //                   isScrolled ? 'bg-orange-500' : 'bg-white'
// //                 } group-hover:w-full transition-all duration-300`} />
// //               </motion.div>
// //             </Link>

// //             {/* Desktop Navigation */}
// //             <nav className="hidden md:flex items-center gap-8">
// //               {/* Search Bar */}
// //               <motion.form
// //                 onSubmit={handleSubmit}
// //                 className="relative"
// //                 initial={{ opacity: 0, scale: 0.9 }}
// //                 animate={{ opacity: 1, scale: 1 }}
// //                 transition={{ delay: 0.2 }}
// //               >
// //                 <input
// //                   type="text"
// //                   placeholder="Search properties..."
// //                   className={`w-72 px-5 py-2.5 rounded-full ${
// //                     isScrolled
// //                       ? 'bg-gray-100 border-gray-300 text-gray-800'
// //                       : 'bg-white/20 backdrop-blur-md border-white/30 text-white placeholder-white/70'
// //                   } border focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all duration-300 pr-12`}
// //                   value={searchTerm}
// //                   onChange={(e) => setSearchTerm(e.target.value)}
// //                 />
// //                 <motion.button
// //                   whileHover={{ scale: 1.1 }}
// //                   whileTap={{ scale: 0.9 }}
// //                   type="submit"
// //                   className={`absolute right-3 top-1/2 -translate-y-1/2 ${
// //                     isScrolled ? 'text-orange-500' : 'text-white'
// //                   } hover:text-orange-400 transition-colors`}
// //                 >
// //                   <FaSearch />
// //                 </motion.button>
// //               </motion.form>

// //               {/* Navigation Links */}
// //               <NavLinks 
// //                 isScrolled={isScrolled} 
// //                 currentUser={currentUser}
// //                 onClick={() => {}}
// //               />
// //             </nav>

// //             {/* Mobile Menu Button */}
// //             <motion.button
// //               whileTap={{ scale: 0.9 }}
// //               onClick={() => setIsMenuOpen(!isMenuOpen)}
// //               className={`md:hidden p-2 rounded-lg ${
// //                 isScrolled 
// //                   ? 'text-gray-800 hover:bg-gray-100' 
// //                   : 'text-white hover:bg-white/20'
// //               } transition-colors`}
// //             >
// //               {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
// //             </motion.button>
// //           </div>
// //         </div>
// //       </motion.header>

// //       {/* Mobile Menu Overlay */}
// //       <AnimatePresence>
// //         {isMenuOpen && (
// //           <>
// //             <motion.div
// //               initial={{ opacity: 0 }}
// //               animate={{ opacity: 1 }}
// //               exit={{ opacity: 0 }}
// //               onClick={() => setIsMenuOpen(false)}
// //               className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
// //             />
            
// //             <motion.div
// //               initial={{ x: '100%' }}
// //               animate={{ x: 0 }}
// //               exit={{ x: '100%' }}
// //               transition={{ type: 'spring', damping: 25 }}
// //               className={`fixed top-0 right-0 bottom-0 w-72 z-50 md:hidden ${
// //                 isScrolled ? 'bg-white' : 'bg-gradient-to-b from-orange-500 to-orange-600'
// //               } shadow-2xl overflow-y-auto`}
// //             >
// //               <div className="p-6">
// //                 <div className="flex justify-end mb-8">
// //                   <motion.button
// //                     whileTap={{ scale: 0.9 }}
// //                     onClick={() => setIsMenuOpen(false)}
// //                     className={`p-2 rounded-lg ${
// //                       isScrolled ? 'text-gray-800' : 'text-white'
// //                     }`}
// //                   >
// //                     <FaTimes size={24} />
// //                   </motion.button>
// //                 </div>

// //                 {/* Mobile Search */}
// //                 <form onSubmit={handleSubmit} className="mb-8">
// //                   <div className="relative">
// //                     <input
// //                       type="text"
// //                       placeholder="Search properties..."
// //                       className={`w-full px-5 py-3 rounded-xl ${
// //                         isScrolled
// //                           ? 'bg-gray-100 border-gray-300 text-gray-800'
// //                           : 'bg-white/20 backdrop-blur-md border-white/30 text-white placeholder-white/70'
// //                       } border focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all pr-12`}
// //                       value={searchTerm}
// //                       onChange={(e) => setSearchTerm(e.target.value)}
// //                     />
// //                     <button
// //                       type="submit"
// //                       className={`absolute right-3 top-1/2 -translate-y-1/2 ${
// //                         isScrolled ? 'text-orange-500' : 'text-white'
// //                       }`}
// //                     >
// //                       <FaSearch />
// //                     </button>
// //                   </div>
// //                 </form>

// //                 {/* Mobile Navigation Links */}
// //                 <div className="space-y-4">
// //                   <NavLinks 
// //                     isScrolled={isScrolled} 
// //                     currentUser={currentUser}
// //                     mobile
// //                     onClick={() => setIsMenuOpen(false)}
// //                   />
// //                 </div>
// //               </div>
// //             </motion.div>
// //           </>
// //         )}
// //       </AnimatePresence>

// //       {/* Spacer to prevent content from hiding under fixed header */}
// //       <div className={`${isScrolled ? 'h-16' : 'h-20'} transition-all duration-300`} />
// //     </>
// //   );
// // }

// // // Reusable Navigation Links Component
// // function NavLinks({ isScrolled, currentUser, mobile = false, onClick }) {
// //   const linkClass = `relative group transition-colors duration-300 ${
// //     mobile 
// //       ? 'block py-3 px-4 rounded-lg text-lg font-medium'
// //       : 'inline-flex items-center gap-2'
// //   } ${
// //     isScrolled 
// //       ? mobile 
// //         ? 'text-gray-800 hover:bg-orange-50 hover:text-orange-600' 
// //         : 'text-gray-700 hover:text-orange-600'
// //       : mobile
// //         ? 'text-white hover:bg-white/20'
// //         : 'text-white hover:text-orange-200'
// //   }`;

// //   const iconClass = mobile ? 'mr-3' : '';

// //   const links = [
// //     { to: '/', icon: FaHome, label: 'Home' },
// //     { to: '/about', icon: FaInfoCircle, label: 'About' },
// //   ];

// //   return (
// //     <>
// //       {links.map((link) => (
// //         <Link key={link.to} to={link.to} onClick={onClick}>
// //           <motion.div
// //             whileHover={mobile ? { x: 5 } : { scale: 1.05 }}
// //             whileTap={{ scale: 0.95 }}
// //             className={linkClass}
// //           >
// //             <link.icon className={iconClass} />
// //             <span>{link.label}</span>
// //             {!mobile && (
// //               <span className={`absolute -bottom-1 left-0 w-0 h-0.5 ${
// //                 isScrolled ? 'bg-orange-500' : 'bg-white'
// //               } group-hover:w-full transition-all duration-300`} />
// //             )}
// //           </motion.div>
// //         </Link>
// //       ))}

// //       {/* Profile/Sign In Link */}
// //       <Link to="/profile" onClick={onClick}>
// //         <motion.div
// //           whileHover={mobile ? { x: 5 } : { scale: 1.05 }}
// //           whileTap={{ scale: 0.95 }}
// //           className={mobile ? linkClass : ''}
// //         >
// //           {currentUser ? (
// //             <div className={`flex items-center gap-3 ${mobile ? '' : 'ml-2'}`}>
// //               <motion.img
// //                 whileHover={{ scale: 1.1 }}
// //                 whileTap={{ scale: 0.9 }}
// //                 className={`h-10 w-10 rounded-full object-cover ring-2 transition-all duration-300 ${
// //                   isScrolled ? 'ring-orange-500' : 'ring-white'
// //                 }`}
// //                 src={currentUser.avatar}
// //                 alt="profile"
// //               />
// //               {mobile && (
// //                 <span className={isScrolled ? 'text-gray-800' : 'text-white'}>
// //                   Profile
// //                 </span>
// //               )}
// //             </div>
// //           ) : (
// //             <div className={`flex items-center gap-2 ${
// //               mobile 
// //                 ? '' 
// //                 : `px-5 py-2 rounded-full ${
// //                     isScrolled
// //                       ? 'bg-orange-500 text-white'
// //                       : 'bg-white text-orange-600'
// //                   } shadow-md hover:shadow-lg transition-all duration-300`
// //             }`}>
// //               <FaUser />
// //               <span>Sign In</span>
// //             </div>
// //           )}
// //         </motion.div>
// //       </Link>
// //     </>
// //   );
// // }

// import { FaSearch, FaHome, FaInfoCircle, FaUser, FaBars, FaTimes, FaShieldAlt } from 'react-icons/fa';
// import { FiTrendingUp } from 'react-icons/fi';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { useSelector } from 'react-redux';
// import { useEffect, useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';

// export default function Header() {
//   const { currentUser } = useSelector((state) => state.user);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const navigate = useNavigate();
//   const location = useLocation();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const urlParams = new URLSearchParams(location.search);
//     urlParams.set('searchTerm', searchTerm);
//     navigate(`/search?${urlParams.toString()}`);
//     setIsMenuOpen(false);
//   };

//   useEffect(() => {
//     const urlParams = new URLSearchParams(location.search);
//     const searchTermFromUrl = urlParams.get('searchTerm');
//     if (searchTermFromUrl) {
//       setSearchTerm(searchTermFromUrl);
//     }
//   }, [location.search]);

//   // Handle scroll effect
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 20);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   // Close mobile menu on route change
//   useEffect(() => {
//     setIsMenuOpen(false);
//   }, [location.pathname]);

//   return (
//     <>
//       <motion.header 
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         transition={{ duration: 0.5 }}
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//           isScrolled 
//             ? 'bg-white/95 backdrop-blur-lg shadow-lg py-2' 
//             : 'bg-gradient-to-r from-orange-500/90 to-orange-600/90 backdrop-blur-md py-4'
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6">
//           <div className="flex justify-between items-center">
            
//             {/* Logo with Animation */}
//             <Link to="/" className="relative group">
//               <motion.div
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <h1 className="text-2xl sm:text-3xl font-bold">
//                   <span className={`${
//                     isScrolled ? 'text-orange-500' : 'text-white'
//                   }`}>
//                     Nest
//                   </span>
//                   <span className={`${
//                     isScrolled ? 'text-gray-800' : 'text-orange-100'
//                   }`}>
//                     -Finder
//                   </span>
//                 </h1>
//                 <div className={`absolute -bottom-1 left-0 w-0 h-0.5 ${
//                   isScrolled ? 'bg-orange-500' : 'bg-white'
//                 } group-hover:w-full transition-all duration-300`} />
//               </motion.div>
//             </Link>

//             {/* Desktop Navigation */}
//             <nav className="hidden md:flex items-center gap-8">
//               {/* Search Bar */}
//               <motion.form
//                 onSubmit={handleSubmit}
//                 className="relative"
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ delay: 0.2 }}
//               >
//                 <input
//                   type="text"
//                   placeholder="Search properties..."
//                   className={`w-72 px-5 py-2.5 rounded-full ${
//                     isScrolled
//                       ? 'bg-gray-100 border-gray-300 text-gray-800'
//                       : 'bg-white/20 backdrop-blur-md border-white/30 text-white placeholder-white/70'
//                   } border focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all duration-300 pr-12`}
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                 />
//                 <motion.button
//                   whileHover={{ scale: 1.1 }}
//                   whileTap={{ scale: 0.9 }}
//                   type="submit"
//                   className={`absolute right-3 top-1/2 -translate-y-1/2 ${
//                     isScrolled ? 'text-orange-500' : 'text-white'
//                   } hover:text-orange-400 transition-colors`}
//                 >
//                   <FaSearch />
//                 </motion.button>
//               </motion.form>

//               {/* Navigation Links */}
//               <NavLinks 
//                 isScrolled={isScrolled} 
//                 currentUser={currentUser}
//                 onClick={() => {}}
//               />
//             </nav>

//             {/* Mobile Menu Button */}
//             <motion.button
//               whileTap={{ scale: 0.9 }}
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className={`md:hidden p-2 rounded-lg ${
//                 isScrolled 
//                   ? 'text-gray-800 hover:bg-gray-100' 
//                   : 'text-white hover:bg-white/20'
//               } transition-colors`}
//             >
//               {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
//             </motion.button>
//           </div>
//         </div>
//       </motion.header>

//       {/* Mobile Menu Overlay */}
//       <AnimatePresence>
//         {isMenuOpen && (
//           <>
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setIsMenuOpen(false)}
//               className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
//             />
            
//             <motion.div
//               initial={{ x: '100%' }}
//               animate={{ x: 0 }}
//               exit={{ x: '100%' }}
//               transition={{ type: 'spring', damping: 25 }}
//               className={`fixed top-0 right-0 bottom-0 w-72 z-50 md:hidden ${
//                 isScrolled ? 'bg-white' : 'bg-gradient-to-b from-orange-500 to-orange-600'
//               } shadow-2xl overflow-y-auto`}
//             >
//               <div className="p-6">
//                 <div className="flex justify-end mb-8">
//                   <motion.button
//                     whileTap={{ scale: 0.9 }}
//                     onClick={() => setIsMenuOpen(false)}
//                     className={`p-2 rounded-lg ${
//                       isScrolled ? 'text-gray-800' : 'text-white'
//                     }`}
//                   >
//                     <FaTimes size={24} />
//                   </motion.button>
//                 </div>

//                 {/* Mobile Search */}
//                 <form onSubmit={handleSubmit} className="mb-8">
//                   <div className="relative">
//                     <input
//                       type="text"
//                       placeholder="Search properties..."
//                       className={`w-full px-5 py-3 rounded-xl ${
//                         isScrolled
//                           ? 'bg-gray-100 border-gray-300 text-gray-800'
//                           : 'bg-white/20 backdrop-blur-md border-white/30 text-white placeholder-white/70'
//                       } border focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all pr-12`}
//                       value={searchTerm}
//                       onChange={(e) => setSearchTerm(e.target.value)}
//                     />
//                     <button
//                       type="submit"
//                       className={`absolute right-3 top-1/2 -translate-y-1/2 ${
//                         isScrolled ? 'text-orange-500' : 'text-white'
//                       }`}
//                     >
//                       <FaSearch />
//                     </button>
//                   </div>
//                 </form>

//                 {/* Mobile Navigation Links */}
//                 <div className="space-y-4">
//                   <NavLinks 
//                     isScrolled={isScrolled} 
//                     currentUser={currentUser}
//                     mobile
//                     onClick={() => setIsMenuOpen(false)}
//                   />
//                 </div>
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>

//       {/* Spacer to prevent content from hiding under fixed header */}
//       <div className={`${isScrolled ? 'h-16' : 'h-20'} transition-all duration-300`} />
//     </>
//   );
// }

// // Reusable Navigation Links Component
// function NavLinks({ isScrolled, currentUser, mobile = false, onClick }) {
//   const linkClass = `relative group transition-colors duration-300 ${
//     mobile 
//       ? 'block py-3 px-4 rounded-lg text-lg font-medium'
//       : 'inline-flex items-center gap-2'
//   } ${
//     isScrolled 
//       ? mobile 
//         ? 'text-gray-800 hover:bg-orange-50 hover:text-orange-600' 
//         : 'text-gray-700 hover:text-orange-600'
//       : mobile
//         ? 'text-white hover:bg-white/20'
//         : 'text-white hover:text-orange-200'
//   }`;

//   const iconClass = mobile ? 'mr-3' : '';

//   const links = [
//     { to: '/', icon: FaHome, label: 'Home' },
//     { to: '/about', icon: FaInfoCircle, label: 'About' },
//     { to: '/pricing-curve', icon: FiTrendingUp, label: 'Pricing' },
//     ...(currentUser?.role === 'manager' || currentUser?.role === 'admin'
//       ? [{ to: '/dashboard', icon: FaShieldAlt, label: currentUser.role === 'admin' ? 'Admin' : 'Manager' }]
//       : []),
//   ];

//   return (
//     <>
//       {links.map((link) => (
//         <Link key={link.to} to={link.to} onClick={onClick}>
//           <motion.div
//             whileHover={mobile ? { x: 5 } : { scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className={linkClass}
//           >
//             <link.icon className={iconClass} />
//             <span>{link.label}</span>
//             {!mobile && (
//               <span className={`absolute -bottom-1 left-0 w-0 h-0.5 ${
//                 isScrolled ? 'bg-orange-500' : 'bg-white'
//               } group-hover:w-full transition-all duration-300`} />
//             )}
//           </motion.div>
//         </Link>
//       ))}

//       {/* Profile/Sign In Link */}
//       <Link to="/profile" onClick={onClick}>
//         <motion.div
//           whileHover={mobile ? { x: 5 } : { scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//           className={mobile ? linkClass : ''}
//         >
//           {currentUser ? (
//             <div className={`flex items-center gap-3 ${mobile ? '' : 'ml-2'}`}>
//               <motion.img
//                 whileHover={{ scale: 1.1 }}
//                 whileTap={{ scale: 0.9 }}
//                 className={`h-10 w-10 rounded-full object-cover ring-2 transition-all duration-300 ${
//                   isScrolled ? 'ring-orange-500' : 'ring-white'
//                 }`}
//                 src={currentUser.avatar}
//                 alt="profile"
//               />
//               {mobile && (
//                 <span className={isScrolled ? 'text-gray-800' : 'text-white'}>
//                   Profile
//                 </span>
//               )}
//             </div>
//           ) : (
//             <div className={`flex items-center gap-2 ${
//               mobile 
//                 ? '' 
//                 : `px-5 py-2 rounded-full ${
//                     isScrolled
//                       ? 'bg-orange-500 text-white'
//                       : 'bg-white text-orange-600'
//                   } shadow-md hover:shadow-lg transition-all duration-300`
//             }`}>
//               <FaUser />
//               <span>Sign In</span>
//             </div>
//           )}
//         </motion.div>
//       </Link>
//     </>
//   );
// }

// import { FaSearch, FaHome, FaInfoCircle, FaUser, FaBars, FaTimes } from 'react-icons/fa';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { useSelector } from 'react-redux';
// import { useEffect, useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';

// export default function Header() {
//   const { currentUser } = useSelector((state) => state.user);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const navigate = useNavigate();
//   const location = useLocation();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const urlParams = new URLSearchParams(location.search);
//     urlParams.set('searchTerm', searchTerm);
//     navigate(`/search?${urlParams.toString()}`);
//     setIsMenuOpen(false);
//   };

//   useEffect(() => {
//     const urlParams = new URLSearchParams(location.search);
//     const searchTermFromUrl = urlParams.get('searchTerm');
//     if (searchTermFromUrl) {
//       setSearchTerm(searchTermFromUrl);
//     }
//   }, [location.search]);

//   // Handle scroll effect
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 20);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   // Close mobile menu on route change
//   useEffect(() => {
//     setIsMenuOpen(false);
//   }, [location.pathname]);

//   return (
//     <>
//       <motion.header 
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         transition={{ duration: 0.5 }}
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//           isScrolled 
//             ? 'bg-white/95 backdrop-blur-lg shadow-lg py-2' 
//             : 'bg-gradient-to-r from-orange-500/90 to-orange-600/90 backdrop-blur-md py-4'
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6">
//           <div className="flex justify-between items-center">
            
//             {/* Logo with Animation */}
//             <Link to="/" className="relative group">
//               <motion.div
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <h1 className="text-2xl sm:text-3xl font-bold">
//                   <span className={`${
//                     isScrolled ? 'text-orange-500' : 'text-white'
//                   }`}>
//                     Nest
//                   </span>
//                   <span className={`${
//                     isScrolled ? 'text-gray-800' : 'text-orange-100'
//                   }`}>
//                     -Finder
//                   </span>
//                 </h1>
//                 <div className={`absolute -bottom-1 left-0 w-0 h-0.5 ${
//                   isScrolled ? 'bg-orange-500' : 'bg-white'
//                 } group-hover:w-full transition-all duration-300`} />
//               </motion.div>
//             </Link>

//             {/* Desktop Navigation */}
//             <nav className="hidden md:flex items-center gap-8">
//               {/* Search Bar */}
//               <motion.form
//                 onSubmit={handleSubmit}
//                 className="relative"
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ delay: 0.2 }}
//               >
//                 <input
//                   type="text"
//                   placeholder="Search properties..."
//                   className={`w-72 px-5 py-2.5 rounded-full ${
//                     isScrolled
//                       ? 'bg-gray-100 border-gray-300 text-gray-800'
//                       : 'bg-white/20 backdrop-blur-md border-white/30 text-white placeholder-white/70'
//                   } border focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all duration-300 pr-12`}
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                 />
//                 <motion.button
//                   whileHover={{ scale: 1.1 }}
//                   whileTap={{ scale: 0.9 }}
//                   type="submit"
//                   className={`absolute right-3 top-1/2 -translate-y-1/2 ${
//                     isScrolled ? 'text-orange-500' : 'text-white'
//                   } hover:text-orange-400 transition-colors`}
//                 >
//                   <FaSearch />
//                 </motion.button>
//               </motion.form>

//               {/* Navigation Links */}
//               <NavLinks 
//                 isScrolled={isScrolled} 
//                 currentUser={currentUser}
//                 onClick={() => {}}
//               />
//             </nav>

//             {/* Mobile Menu Button */}
//             <motion.button
//               whileTap={{ scale: 0.9 }}
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className={`md:hidden p-2 rounded-lg ${
//                 isScrolled 
//                   ? 'text-gray-800 hover:bg-gray-100' 
//                   : 'text-white hover:bg-white/20'
//               } transition-colors`}
//             >
//               {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
//             </motion.button>
//           </div>
//         </div>
//       </motion.header>

//       {/* Mobile Menu Overlay */}
//       <AnimatePresence>
//         {isMenuOpen && (
//           <>
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setIsMenuOpen(false)}
//               className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
//             />
            
//             <motion.div
//               initial={{ x: '100%' }}
//               animate={{ x: 0 }}
//               exit={{ x: '100%' }}
//               transition={{ type: 'spring', damping: 25 }}
//               className={`fixed top-0 right-0 bottom-0 w-72 z-50 md:hidden ${
//                 isScrolled ? 'bg-white' : 'bg-gradient-to-b from-orange-500 to-orange-600'
//               } shadow-2xl overflow-y-auto`}
//             >
//               <div className="p-6">
//                 <div className="flex justify-end mb-8">
//                   <motion.button
//                     whileTap={{ scale: 0.9 }}
//                     onClick={() => setIsMenuOpen(false)}
//                     className={`p-2 rounded-lg ${
//                       isScrolled ? 'text-gray-800' : 'text-white'
//                     }`}
//                   >
//                     <FaTimes size={24} />
//                   </motion.button>
//                 </div>

//                 {/* Mobile Search */}
//                 <form onSubmit={handleSubmit} className="mb-8">
//                   <div className="relative">
//                     <input
//                       type="text"
//                       placeholder="Search properties..."
//                       className={`w-full px-5 py-3 rounded-xl ${
//                         isScrolled
//                           ? 'bg-gray-100 border-gray-300 text-gray-800'
//                           : 'bg-white/20 backdrop-blur-md border-white/30 text-white placeholder-white/70'
//                       } border focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all pr-12`}
//                       value={searchTerm}
//                       onChange={(e) => setSearchTerm(e.target.value)}
//                     />
//                     <button
//                       type="submit"
//                       className={`absolute right-3 top-1/2 -translate-y-1/2 ${
//                         isScrolled ? 'text-orange-500' : 'text-white'
//                       }`}
//                     >
//                       <FaSearch />
//                     </button>
//                   </div>
//                 </form>

//                 {/* Mobile Navigation Links */}
//                 <div className="space-y-4">
//                   <NavLinks 
//                     isScrolled={isScrolled} 
//                     currentUser={currentUser}
//                     mobile
//                     onClick={() => setIsMenuOpen(false)}
//                   />
//                 </div>
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>

//       {/* Spacer to prevent content from hiding under fixed header */}
//       <div className={`${isScrolled ? 'h-16' : 'h-20'} transition-all duration-300`} />
//     </>
//   );
// }

// // Reusable Navigation Links Component
// function NavLinks({ isScrolled, currentUser, mobile = false, onClick }) {
//   const linkClass = `relative group transition-colors duration-300 ${
//     mobile 
//       ? 'block py-3 px-4 rounded-lg text-lg font-medium'
//       : 'inline-flex items-center gap-2'
//   } ${
//     isScrolled 
//       ? mobile 
//         ? 'text-gray-800 hover:bg-orange-50 hover:text-orange-600' 
//         : 'text-gray-700 hover:text-orange-600'
//       : mobile
//         ? 'text-white hover:bg-white/20'
//         : 'text-white hover:text-orange-200'
//   }`;

//   const iconClass = mobile ? 'mr-3' : '';

//   const links = [
//     { to: '/', icon: FaHome, label: 'Home' },
//     { to: '/about', icon: FaInfoCircle, label: 'About' },
//   ];

//   return (
//     <>
//       {links.map((link) => (
//         <Link key={link.to} to={link.to} onClick={onClick}>
//           <motion.div
//             whileHover={mobile ? { x: 5 } : { scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className={linkClass}
//           >
//             <link.icon className={iconClass} />
//             <span>{link.label}</span>
//             {!mobile && (
//               <span className={`absolute -bottom-1 left-0 w-0 h-0.5 ${
//                 isScrolled ? 'bg-orange-500' : 'bg-white'
//               } group-hover:w-full transition-all duration-300`} />
//             )}
//           </motion.div>
//         </Link>
//       ))}

//       {/* Profile/Sign In Link */}
//       <Link to="/profile" onClick={onClick}>
//         <motion.div
//           whileHover={mobile ? { x: 5 } : { scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//           className={mobile ? linkClass : ''}
//         >
//           {currentUser ? (
//             <div className={`flex items-center gap-3 ${mobile ? '' : 'ml-2'}`}>
//               <motion.img
//                 whileHover={{ scale: 1.1 }}
//                 whileTap={{ scale: 0.9 }}
//                 className={`h-10 w-10 rounded-full object-cover ring-2 transition-all duration-300 ${
//                   isScrolled ? 'ring-orange-500' : 'ring-white'
//                 }`}
//                 src={currentUser.avatar}
//                 alt="profile"
//               />
//               {mobile && (
//                 <span className={isScrolled ? 'text-gray-800' : 'text-white'}>
//                   Profile
//                 </span>
//               )}
//             </div>
//           ) : (
//             <div className={`flex items-center gap-2 ${
//               mobile 
//                 ? '' 
//                 : `px-5 py-2 rounded-full ${
//                     isScrolled
//                       ? 'bg-orange-500 text-white'
//                       : 'bg-white text-orange-600'
//                   } shadow-md hover:shadow-lg transition-all duration-300`
//             }`}>
//               <FaUser />
//               <span>Sign In</span>
//             </div>
//           )}
//         </motion.div>
//       </Link>
//     </>
//   );
// }

import { FaSearch, FaHome, FaInfoCircle, FaUser, FaBars, FaTimes, FaShieldAlt, FaMapMarkerAlt, FaSuitcase, FaNewspaper } from 'react-icons/fa';
import { FiTrendingUp, FiCalendar } from 'react-icons/fi';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const { currentUser } = useSelector((state) => state.user);
  const [searchTerm, setSearchTerm] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (e) => {
    e.preventDefault();
    const urlParams = new URLSearchParams(location.search);
    urlParams.set('searchTerm', searchTerm);
    navigate(`/search?${urlParams.toString()}`);
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const searchTermFromUrl = urlParams.get('searchTerm');
    if (searchTermFromUrl) {
      setSearchTerm(searchTermFromUrl);
    }
  }, [location.search]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-lg shadow-lg py-2' 
            : 'bg-gradient-to-r from-orange-500/90 to-orange-600/90 backdrop-blur-md py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center">
            
            {/* Logo with Animation */}
            <Link to="/" className="relative group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <h1 className="text-2xl sm:text-3xl font-bold">
                  <span className={`${
                    isScrolled ? 'text-orange-500' : 'text-white'
                  }`}>
                    Nest
                  </span>
                  <span className={`${
                    isScrolled ? 'text-gray-800' : 'text-orange-100'
                  }`}>
                    -Finder
                  </span>
                </h1>
                <div className={`absolute -bottom-1 left-0 w-0 h-0.5 ${
                  isScrolled ? 'bg-orange-500' : 'bg-white'
                } group-hover:w-full transition-all duration-300`} />
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {/* Search Bar */}
              <motion.form
                onSubmit={handleSubmit}
                className="relative"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <input
                  type="text"
                  placeholder="Search properties..."
                  className={`w-72 px-5 py-2.5 rounded-full ${
                    isScrolled
                      ? 'bg-gray-100 border-gray-300 text-gray-800'
                      : 'bg-white/20 backdrop-blur-md border-white/30 text-white placeholder-white/70'
                  } border focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all duration-300 pr-12`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  type="submit"
                  className={`absolute right-3 top-1/2 -translate-y-1/2 ${
                    isScrolled ? 'text-orange-500' : 'text-white'
                  } hover:text-orange-400 transition-colors`}
                >
                  <FaSearch />
                </motion.button>
              </motion.form>

              {/* Navigation Links */}
              <NavLinks 
                isScrolled={isScrolled} 
                currentUser={currentUser}
                onClick={() => {}}
              />
            </nav>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-2 rounded-lg ${
                isScrolled 
                  ? 'text-gray-800 hover:bg-gray-100' 
                  : 'text-white hover:bg-white/20'
              } transition-colors`}
            >
              {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
            />
            
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className={`fixed top-0 right-0 bottom-0 w-72 z-50 md:hidden ${
                isScrolled ? 'bg-white' : 'bg-gradient-to-b from-orange-500 to-orange-600'
              } shadow-2xl overflow-y-auto`}
            >
              <div className="p-6">
                <div className="flex justify-end mb-8">
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsMenuOpen(false)}
                    className={`p-2 rounded-lg ${
                      isScrolled ? 'text-gray-800' : 'text-white'
                    }`}
                  >
                    <FaTimes size={24} />
                  </motion.button>
                </div>

                {/* Mobile Search */}
                <form onSubmit={handleSubmit} className="mb-8">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search properties..."
                      className={`w-full px-5 py-3 rounded-xl ${
                        isScrolled
                          ? 'bg-gray-100 border-gray-300 text-gray-800'
                          : 'bg-white/20 backdrop-blur-md border-white/30 text-white placeholder-white/70'
                      } border focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all pr-12`}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button
                      type="submit"
                      className={`absolute right-3 top-1/2 -translate-y-1/2 ${
                        isScrolled ? 'text-orange-500' : 'text-white'
                      }`}
                    >
                      <FaSearch />
                    </button>
                  </div>
                </form>

                {/* Mobile Navigation Links */}
                <div className="space-y-4">
                  <NavLinks 
                    isScrolled={isScrolled} 
                    currentUser={currentUser}
                    mobile
                    onClick={() => setIsMenuOpen(false)}
                  />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer to prevent content from hiding under fixed header */}
      <div className={`${isScrolled ? 'h-16' : 'h-20'} transition-all duration-300`} />
    </>
  );
}

// Reusable Navigation Links Component
function NavLinks({ isScrolled, currentUser, mobile = false, onClick }) {
  const linkClass = `relative group transition-colors duration-300 ${
    mobile 
      ? 'block py-3 px-4 rounded-lg text-lg font-medium'
      : 'inline-flex items-center gap-2'
  } ${
    isScrolled 
      ? mobile 
        ? 'text-gray-800 hover:bg-orange-50 hover:text-orange-600' 
        : 'text-gray-700 hover:text-orange-600'
      : mobile
        ? 'text-white hover:bg-white/20'
        : 'text-white hover:text-orange-200'
  }`;

  const iconClass = mobile ? 'mr-3' : '';

  const links = [
    { to: '/', icon: FaHome, label: 'Home' },
    { to: '/about', icon: FaInfoCircle, label: 'About' },
    { to: '/sightseeing', icon: FaMapMarkerAlt, label: 'Sightseeing' },
    { to: '/blog', icon: FaNewspaper, label: 'Blog' },
    { to: '/pricing-curve', icon: FiTrendingUp, label: 'Pricing' },
    ...(currentUser
      ? [{ to: '/my-trips', icon: FiCalendar, label: 'My Trips' }]
      : []),
    ...(currentUser?.role === 'manager' || currentUser?.role === 'admin'
      ? [{ to: '/dashboard', icon: FaShieldAlt, label: currentUser.role === 'admin' ? 'Admin' : 'Manager' }]
      : []),
  ];

  return (
    <>
      {links.map((link) => (
        <Link key={link.to} to={link.to} onClick={onClick}>
          <motion.div
            whileHover={mobile ? { x: 5 } : { scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={linkClass}
          >
            <link.icon className={iconClass} />
            <span>{link.label}</span>
            {!mobile && (
              <span className={`absolute -bottom-1 left-0 w-0 h-0.5 ${
                isScrolled ? 'bg-orange-500' : 'bg-white'
              } group-hover:w-full transition-all duration-300`} />
            )}
          </motion.div>
        </Link>
      ))}

      {/* Profile/Sign In Link */}
      <Link to="/profile" onClick={onClick}>
        <motion.div
          whileHover={mobile ? { x: 5 } : { scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={mobile ? linkClass : ''}
        >
          {currentUser ? (
            <div className={`flex items-center gap-3 ${mobile ? '' : 'ml-2'}`}>
              <motion.img
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`h-10 w-10 rounded-full object-cover ring-2 transition-all duration-300 ${
                  isScrolled ? 'ring-orange-500' : 'ring-white'
                }`}
                src={currentUser.avatar}
                alt="profile"
              />
              {mobile && (
                <span className={isScrolled ? 'text-gray-800' : 'text-white'}>
                  Profile
                </span>
              )}
            </div>
          ) : (
            <div className={`flex items-center gap-2 ${
              mobile 
                ? '' 
                : `px-5 py-2 rounded-full ${
                    isScrolled
                      ? 'bg-orange-500 text-white'
                      : 'bg-white text-orange-600'
                  } shadow-md hover:shadow-lg transition-all duration-300`
            }`}>
              <FaUser />
              <span>Sign In</span>
            </div>
          )}
        </motion.div>
      </Link>
    </>
  );
}