import { motion } from "framer-motion";
import { Utensils, Coffee, History, User } from "lucide-react";
import { NavLink } from "react-router-dom";
import UserSidebar from "../../components/user/UserSidebar"; 
import Footer from "../../components/common/Footer";

export default function CanteenLanding() {
  const features = [
    { 
      icon: <Utensils className="w-12 h-12 text-orange-500" />, 
      title: "About Us", 
      desc: "A little bit about NED Canteen and our mission.",
      link: "/about"
    },
    { 
      icon: <Coffee className="w-12 h-12 text-blue-600"  />, 
      title: "Orders", 
      desc: "Place and track your orders instantly.",
      link: "/cart"
    },
    { 
      icon: <History className="w-12 h-12 text-gray-700" />, 
      title: "History", 
      desc: "View your past meals and favorites.",
      link: "/orders"
    },
    { 
      icon: <User className="w-12 h-12 text-orange-400" />, 
      title: "Profile", 
      desc: "Manage your account and settings.",
      link: "/profile"
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 120 } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-gray-100 to-blue-100 flex flex-col">
      {/* Sidebar/Header */}
      <UserSidebar />
      
      {/* Main Content */}
      <div className="flex-1">
        {/* Hero Section */}
        <section className="flex flex-col md:flex-row items-center justify-center px-6 py-16 gap-12 relative overflow-hidden">
          {/* Floating glow effect */}
          <motion.div 
            className="absolute top-0 left-0 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
            animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
            transition={{ repeat: Infinity, duration: 8 }}
          />
          <motion.div 
            className="absolute bottom-0 right-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
            animate={{ x: [0, -40, 0], y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 10 }}
          />

          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 max-w-lg z-10"
          >
            <h2 className="text-5xl font-extrabold text-gray-800 leading-snug">
              Welcome to <span className="text-orange-500">NED Canteen</span> 🍴
            </h2>
            <p className="text-lg text-gray-600">
              Order your favorite meals, track orders in real-time, and explore the best canteens on campus with ease.
            </p>
            <div className="flex gap-4">
              <NavLink 
                to="/cart"
                className="bg-orange-500 hover:bg-orange-600 text-white shadow-lg rounded-2xl px-6 py-3 text-lg font-semibold transition-all hover:scale-105"
              >
                Get Started 🚀
              </NavLink>
              <NavLink 
                to="/cart" 
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 rounded-2xl px-6 py-3 text-lg font-semibold transition-all hover:scale-105"
              >
                Explore Menu 📖
              </NavLink>
            </div>
          </motion.div>

          {/* Right - Hero Image */}
          <motion.img
            src="/NED_logo.png"
            alt="canteen"
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-md rounded-2xl shadow-2xl z-10 hover:scale-105 transition-transform"
          />
        </section>

        {/* Features Section */}
        <motion.section 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="bg-gray-50 py-16 px-6"
        >
          <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10">
            {features.map((feature, i) => (
              <NavLink key={i} to={feature.link} className="block">
                <motion.div
                  variants={itemVariants}
                  whileHover={{ scale: 1.07, y: -5 }}
                  className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition relative overflow-hidden group"
                >
                  {/* Background Glow */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-tr from-orange-100 via-pink-100 to-yellow-100 opacity-20 blur-2xl"
                    animate={{ rotate: [0, 360] }}
                    transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                  />
                  
                  <div className="group-hover:scale-110 transition-transform relative z-10">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mt-4 group-hover:text-orange-600 transition-colors relative z-10">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mt-2 group-hover:text-gray-800 transition-colors relative z-10">
                    {feature.desc}
                  </p>
                </motion.div>
              </NavLink>
            ))}
          </div>
        </motion.section>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
