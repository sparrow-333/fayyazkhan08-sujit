import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FiUsers, 
  FiHome, 
  FiStar, 
  FiMapPin, 
  FiClock,
  FiHeart,
  FiSun,
  FiCoffee,
  FiShield
} from 'react-icons/fi';
import { 
  FaUsers, 
  FaHandsHelping, 
  FaPray, 
  FaWater,
  FaTree,
  FaBell
} from 'react-icons/fa';

export default function About() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    whileInView: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const teamMembers = [
    {
      name: "Akshay gurav",
      role: "Founder & CEO",
      image: " https://media.licdn.com/dms/image/v2/D4D35AQGJVvi5pd6GzQ/profile-framedphoto-shrink_400_400/B4DZsi70KMH0Ac-/0/1765817664451?e=1772280000&v=beta&t=_XUXnb89nCgJK-qDbHVsrMrSPz23J5HXNrVKnjh3Ais",
      bio: "2+ years in hospitality management, dedicated to serving pilgrims"
    },
    {
      name: "Farzeen Shaikh",
      role: "Operations Head",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
      bio: "Ensuring seamless stay experiences for all Maha Kumbh visitors"
    },
    {
      name: "Sujit Jagtap",
      role: "Customer Relations",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
      bio: "24/7 dedicated support for pilgrims and property owners"
    }
  ];

  const stats = [
    { icon: FiHome, value: "500+", label: "Properties" },
    { icon: FiUsers, value: "10,000+", label: "Happy Pilgrims" },
    { icon: FiStar, value: "4.8", label: "Rating" },
    { icon: FiMapPin, value: "50+", label: "Locations" }
  ];

  const features = [
    {
      icon: FaHandsHelping,
      title: "Seva & Service",
      description: "Our mission is to serve pilgrims with the spirit of Seva, ensuring comfortable stays during their spiritual journey."
    },
    {
      icon: FaPray,
      title: "Sacred Proximity",
      description: "Properties carefully selected near Sangam and important temples for easy access to holy dips."
    },
    {
      icon: FaUsers,
      title: "Family Friendly",
      description: "Safe and comfortable accommodations perfect for families and groups visiting Maha Kumbh."
    },
    {
      icon: FiClock,
      title: "24/7 Support",
      description: "Round-the-clock assistance for any needs during your stay at Maha Kumbh."
    },
    {
      icon: FaWater,
      title: "Sacred Rivers",
      description: "Easy access to Sangam and other holy river banks for spiritual ceremonies."
    },
    {
      icon: FiShield,
      title: "Verified Properties",
      description: "All accommodations are thoroughly verified for safety and comfort."
    }
  ];

  const testimonials = [
    {
      name: "Mohan Sharma",
      role: "Pilgrim from Mumbai",
      content: "Found the perfect stay for my family during Maha Kumbh. The team was incredibly helpful and responsive.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80"
    },
    {
      name: "Lakshmi Devi",
      role: "Pilgrim from Chennai",
      content: "Excellent service! The property was clean, well-maintained and close to all important locations.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108777-296fd5c6a5e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80"
    },
    {
      name: "Suresh Patel",
      role: "Property Owner",
      content: "Great platform connecting us with genuine pilgrims. The support team is always there to help.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80"
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section with Animated Background */}
      <section className="relative min-h-[500px] bg-gradient-to-br from-orange-50 via-white to-orange-50 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-40 w-80 h-80 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
              className="inline-block px-6 py-3 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold mb-6"
            >
              <FaWater className="inline mr-2 mb-1" />
              Our Story - Maha Kumbh 2026-27
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
              About
              <span className="relative ml-2">
                <span className="relative z-10 text-orange-500">Nest-Finder Stay</span>
                <motion.span 
                  className="absolute bottom-2 left-0 w-full h-3 bg-orange-200 -z-10"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                />
              </span>
            </h1>

            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Dedicated to serving millions of pilgrims with safe, comfortable, 
              and spiritually-connected accommodations during the sacred Maha Kumbh Mela.
            </p>

            {/* Quick Stats Banner */}
            <motion.div 
              className="mt-12 flex flex-wrap justify-center gap-8"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="text-center"
                >
                  <div className="text-3xl font-bold text-orange-500">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Our <span className="text-orange-500">Mission</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To provide every pilgrim visiting Maha Kumbh with a safe, clean, 
                and comfortable home away from home. We believe that a good stay 
                enhances the spiritual experience.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We're bridging the gap between property owners and devotees, 
                creating a trustworthy platform that serves the massive accommodation 
                needs during this divine gathering.
              </p>

              {/* Feature Pills */}
              <div className="mt-8 flex flex-wrap gap-3">
                {['Safe & Secure', 'Verified Properties', '24/7 Support', 'Best Prices'].map((item, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="px-4 py-2 bg-orange-50 text-orange-600 rounded-full text-sm font-medium"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80" 
                  alt="Maha Kumbh Gathering"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="text-lg font-semibold">Serving pilgrims since 2019</p>
                </div>
              </div>
              
              {/* Floating Cards */}
              <motion.div 
                className="absolute -bottom-4 -left-4 bg-white p-3 rounded-xl shadow-lg"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="flex items-center gap-2">
                  <FaHandsHelping className="text-xl text-orange-500" />
                  <span className="text-sm  text-black font-semibold">Seva Initiative</span>
                </div>
              </motion.div>

              <motion.div 
                className="absolute -top-4 -right-4 bg-white p-3 rounded-xl shadow-lg"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
              >
                <div className="flex items-center gap-2">
                  <FiStar className="text-xl text-yellow-500" />
                  <span className="text-sm  text-black font-semibold">4.8 Rating</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-white">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Why Choose <span className="text-orange-500">Us</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We go beyond just providing accommodation - we ensure a complete 
              spiritual experience for your Maha Kumbh journey
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
                whileHover={{ y: -5 }}
              >
                <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-orange-500 transition-colors">
                  <feature.icon className="text-2xl text-orange-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Meet Our <span className="text-orange-500">Team</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Dedicated professionals working tirelessly to make your Maha Kumbh stay memorable
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
                whileHover={{ y: -5 }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">{member.name}</h3>
                  <p className="text-orange-500 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-white">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              What Pilgrims <span className="text-orange-500">Say</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Real experiences from our guests during Maha Kumbh
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white p-6 rounded-xl shadow-lg"
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover ring-2 ring-orange-500"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FiStar key={i} className="text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 italic">"{testimonial.content}"</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-orange-500 relative overflow-hidden">
        {/* Animated background circles */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-400 rounded-full opacity-30 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-600 rounded-full opacity-30 animate-pulse animation-delay-2000"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready for Your Maha Kumbh Journey?
            </h2>
            <p className="text-orange-100 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of pilgrims who found their perfect stay with us. 
              Book your accommodation today and focus on your spiritual journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/search"
                className="px-8 py-4 bg-white text-orange-500 rounded-xl font-semibold hover:bg-orange-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Find Your Stay
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-orange-600 transition-all duration-300 transform hover:scale-105"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Custom Animations */}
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
      `}</style>
    </div>
  );
}