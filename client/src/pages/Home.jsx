import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, EffectFade } from 'swiper/modules';
import SwiperCore from 'swiper';
import 'swiper/css/bundle';
import 'swiper/css/effect-fade';
import ListingItem from '../components/ListingItem';
import { motion } from 'framer-motion';
import { FiArrowRight, FiHome, FiTrendingUp, FiStar, FiDownload, FiUsers, FiMap } from 'react-icons/fi';
import { FaRupeeSign, FaLeaf, FaWater, FaUsers, FaShieldAlt } from 'react-icons/fa';

export default function Home() {
  const [offerListings, setOfferListings] = useState([]);
  const [saleListings, setSaleListings] = useState([]);
  const [rentListings, setRentListings] = useState([]);
  const [loading, setLoading] = useState(true);

  SwiperCore.use([Navigation, Autoplay, EffectFade]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [offerRes, rentRes, saleRes] = await Promise.all([
          fetch('/api/listing/get?offer=true&limit=4'),
          fetch('/api/listing/get?type=rent&limit=4'),
          fetch('/api/listing/get?type=sale&limit=4')
        ]);

        const offerData = await offerRes.json();
        const rentData = await rentRes.json();
        const saleData = await saleRes.json();

        setOfferListings(offerData);
        setRentListings(rentData);
        setSaleListings(saleData);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="overflow-hidden">
      {/* HERO SECTION with Enhanced Animation */}
      <section className="relative min-h-[600px] bg-gradient-to-br from-orange-50 via-white to-orange-50 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-40 w-80 h-80 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-20 relative z-10">
          <motion.div 
            className="flex flex-col md:flex-row items-center justify-between gap-10"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {/* LEFT TEXT */}
            <motion.div 
              className="flex-1 text-center md:text-left"
              variants={fadeInUp}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
                className="inline-block px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold mb-6"
              >
                ⚡ Special Maha Kumbh 2026-27
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight">
                Find Your Perfect
                <span className="relative ml-2">
                  <span className="relative z-10 text-orange-500">Rental Home</span>
                  <motion.span 
                    className="absolute bottom-2 left-0 w-full h-3 bg-orange-200 -z-10"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                  />
                </span>
                <br />
                for Maha Kumbh
              </h1>

              <motion.p 
                className="mt-6 text-gray-600 text-lg max-w-2xl mx-auto md:mx-0"
                variants={fadeInUp}
              >
                Book trusted rental homes near Sangam for Maha Kumbh 2026-27. 
                Safe, affordable and verified accommodations with 
                <span className="text-orange-500 font-semibold"> 24/7 support</span>.
              </motion.p>

              <motion.div 
                className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
                variants={fadeInUp}
              >
                <Link
                  to="/search?type=rent"
                  className="group relative px-8 py-4 bg-orange-500 text-white rounded-xl font-semibold overflow-hidden shadow-lg hover:shadow-orange-200 transition-all duration-300"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Explore Rentals
                    <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </span>
                  <motion.div 
                    className="absolute inset-0 bg-orange-600"
                    initial={{ x: "100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>

                <Link
                  to="/search"
                  className="px-8 py-4 border-2 border-orange-500 text-orange-500 rounded-xl font-semibold hover:bg-orange-50 transition-all duration-300"
                >
                  View All Properties
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div 
                className="mt-12 flex justify-center md:justify-start gap-8"
                variants={fadeInUp}
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">500+</div>
                  <div className="text-sm text-gray-500">Properties</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">1000+</div>
                  <div className="text-sm text-gray-500">Happy Pilgrims</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">24/7</div>
                  <div className="text-sm text-gray-500">Support</div>
                </div>
              </motion.div>
            </motion.div>

            {/* RIGHT ANIMATION */}
            <motion.div 
              className="flex-1 flex justify-center"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <div className="relative">
                <motion.div 
                  className="w-72 h-72 md:w-96 md:h-96 bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl rotate-6 shadow-2xl overflow-hidden"
                  animate={{ 
                    rotate: [6, 8, 6],
                    scale: [1, 1.02, 1]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" 
                    alt="Beautiful home"
                    className="w-full h-full object-cover opacity-90"
                  />
                </motion.div>
                
                {/* Floating Elements */}
                <motion.div 
                  className="absolute -top-4 -right-4 bg-white p-4 rounded-xl shadow-lg"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <FaRupeeSign className="text-2xl text-orange-500" />
                </motion.div>
                
                <motion.div 
                  className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-lg"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity }}
                >
                  <FiStar className="text-2xl text-yellow-500" />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FEATURED PROPERTIES SWIPER */}
      {offerListings && offerListings.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div 
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Featured Properties
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Hand-picked accommodations with special Maha Kumbh offers
              </p>
            </motion.div>

            <Swiper
              navigation
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              loop={true}
              effect="fade"
              modules={[Navigation, Autoplay, EffectFade]}
              className="rounded-2xl shadow-2xl"
            >
              {offerListings.map((listing) => (
                <SwiperSlide key={listing._id}>
                  <div className="relative h-[500px] group">
                    <div
                      style={{
                        background: `url(${listing.imageUrls[0]}) center no-repeat`,
                        backgroundSize: 'cover',
                      }}
                      className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    
                    <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <h3 className="text-2xl font-bold mb-2">{listing.name}</h3>
                        <p className="text-white/80 mb-4">{listing.location}</p>
                        <Link
                          to={`/listing/${listing._id}`}
                          className="inline-flex items-center gap-2 bg-orange-500 px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
                        >
                          View Details
                          <FiArrowRight />
                        </Link>
                      </motion.div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>
      )}

      {/* QUICK ACTIONS */}
      <section className="py-16 bg-orange-50">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { icon: FiHome, title: "Verified Properties", desc: "All listings are verified by our team" },
              { icon: FiTrendingUp, title: "Best Prices", desc: "Competitive rates for Maha Kumbh" },
              { icon: FiStar, title: "Premium Support", desc: "24/7 customer assistance" }
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center group"
                whileHover={{ y: -5 }}
              >
                <div className="w-16 h-16 mx-auto bg-orange-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-orange-500 transition-colors">
                  <item.icon className="text-2xl text-orange-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>


      {/* NEST FINDER UNIQUE FEATURES */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              🕉 Built for Maha Kumbh Pilgrims
            </span>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Why Choose <span className="text-orange-500">Nest Finder</span>?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Solving real problems for pilgrims, authorities and accommodation providers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: FaWater,
                color: 'bg-cyan-50 text-cyan-600',
                title: '🌊 Ritual-Friendly Filter',
                desc: 'Near Ganga, pure vegetarian, peaceful areas — find spiritually aligned stays',
                link: '/search?nearGanga=true',
                cta: 'Find Near Ganga',
              },
              {
                icon: FaRupeeSign,
                color: 'bg-green-50 text-green-600',
                title: '💰 Budget Optimizer',
                desc: 'Staywise pricing — save more for longer stays. Best budget options closest to temples',
                link: '/search?budgetCategory=budget&nearTemple=true',
                cta: 'Best Budget Deals',
              },
              {
                icon: FaUsers,
                color: 'bg-purple-50 text-purple-600',
                title: '👥 Shared Pilgrim Booking',
                desc: 'Solo travelers can join shared rooms. Verified pilgrim group system & roommate finder',
                link: '/search?sharedRoomAvailable=true&allowsSoloTravelers=true',
                cta: 'Find Shared Rooms',
              },
              {
                icon: FiDownload,
                color: 'bg-orange-50 text-orange-600',
                title: '📴 Offline Mode',
                desc: 'Download booking details & map directions. Works without internet at the Kumbh grounds',
                link: '/search',
                cta: 'Browse & Download',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white border-2 border-gray-100 hover:border-orange-200 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${feature.color}`}>
                  <feature.icon className="text-2xl" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm mb-4 flex-1">{feature.desc}</p>
                <Link to={feature.link} className="text-orange-500 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                  {feature.cta} <FiArrowRight />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VERIFIED BY AUTHORITIES BANNER */}
      <section className="py-10 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="flex flex-col md:flex-row items-center justify-between gap-6 text-white"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div>
              <h3 className="text-2xl font-bold mb-2">🏛️ Centralized Authority Dashboard</h3>
              <p className="text-orange-100">All listings verified, real-time availability tracking for authorities & administrators</p>
            </div>
            <div className="flex gap-4 flex-wrap">
              <Link to="/search?authorityVerified=true" className="px-6 py-3 bg-white text-orange-600 rounded-xl font-semibold hover:bg-orange-50 transition whitespace-nowrap flex items-center gap-2">
                <FaShieldAlt /> Verified Listings
              </Link>
              <Link to="/search?availabilityStatus=available" className="px-6 py-3 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition whitespace-nowrap">
                Available Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* LISTINGS SECTION */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <motion.div 
          className="flex flex-col gap-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {/* Offers */}
          {offerListings.length > 0 && (
            <Section
              title="✨ Special Maha Kumbh Offers"
              subtitle="Exclusive deals for early bookings"
              link="/search?offer=true"
              listings={offerListings}
            />
          )}

          {/* Rent */}
          {rentListings.length > 0 && (
            <Section
              title="🏠 Homes for Rent"
              subtitle="Perfect for families and groups"
              link="/search?type=rent"
              listings={rentListings}
            />
          )}

          {/* Sale */}
          {saleListings.length > 0 && (
            <Section
              title="💰 Properties for Sale"
              subtitle="Investment opportunities near Sangam"
              link="/search?type=sale"
              listings={saleListings}
            />
          )}
        </motion.div>
      </section>

      {/* CUSTOM ANIMATIONS */}
      <style jsx>{`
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

        .fade-in-up {
          animation: fadeInUp 0.6s ease-out;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

/* Enhanced Reusable Section Component */
function Section({ title, subtitle, link, listings }) {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <motion.div variants={fadeInUp}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">{title}</h2>
          {subtitle && <p className="text-gray-600">{subtitle}</p>}
        </div>
        <Link
          className="group flex items-center gap-2 text-orange-500 font-semibold hover:text-orange-600 transition-colors"
          to={link}
        >
          View All Properties
          <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {listings.map((listing, index) => (
          <motion.div
            key={listing._id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="transform transition-all duration-300"
          >
            <ListingItem listing={listing} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}