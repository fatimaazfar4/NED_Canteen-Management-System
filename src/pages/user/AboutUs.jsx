import { motion } from "framer-motion";
import Footer from "../../components/common/Footer";
import UserSidebar from "../../components/user/UserSidebar";

export default function AboutPage() {
  // Variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-gray-100 to-blue-100 flex flex-col">
      {/* Sidebar at the top */}
      <UserSidebar />

      {/* Main content */}
      <div className="flex-1 p-6">
        <motion.div
          initial="hidden"
          animate="show"
          variants={containerVariants}
          className="max-w-4xl mx-auto"
        >
          {/* About Card */}
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-xl shadow-lg p-8 mb-12 relative overflow-hidden"
          >
            {/* Subtle background animation */}
            <motion.div
              className="absolute -top-10 -left-10 w-40 h-40 bg-orange-200 rounded-full blur-3xl opacity-30"
              animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
              transition={{ repeat: Infinity, duration: 8 }}
            />
            <motion.div
              className="absolute bottom-0 right-0 w-40 h-40 bg-blue-200 rounded-full blur-3xl opacity-30"
              animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 10 }}
            />

            <h1 className="text-4xl font-extrabold mb-6 text-orange-600 relative z-10">
              About Us 👨‍🍳
            </h1>
            <p className="text-gray-700 text-lg leading-relaxed mb-6 relative z-10">
              Welcome to the <b className="text-orange-500">NED University Canteen Management System</b>!  
              We provide students with easy access to menus, orders, and history 
              from various canteens like <b className="text-orange-500">SFC</b>, 
              <b className="text-blue-500"> GCR</b>, and 
              <b className="text-green-500"> DMS</b>.  
            </p>
            <p className="text-gray-700 text-lg leading-relaxed relative z-10">
              Our goal is to ensure hygienic, affordable, and quick meals 
              with a seamless digital ordering experience that makes campus life 
              more convenient and enjoyable for everyone.
            </p>
          </motion.div>

          {/* Mission & Vision */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
          >
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition"
            >
              <h2 className="text-2xl font-bold mb-4 text-blue-600">🎯 Our Mission</h2>
              <p className="text-gray-700 leading-relaxed">
                To revolutionize the campus dining experience by providing a digital platform 
                that connects students with quality food from various canteens, ensuring 
                convenience, transparency, and satisfaction in every order.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition"
            >
              <h2 className="text-2xl font-bold mb-4 text-green-600">🌟 Our Vision</h2>
              <p className="text-gray-700 leading-relaxed">
                To become the leading digital canteen management system in educational institutions, 
                promoting healthy eating habits, supporting local vendors, and enhancing 
                the overall student experience through technology.
              </p>
            </motion.div>
          </motion.div>

          {/* Features Section */}
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <h2 className="text-3xl font-bold mb-6 text-gray-800">
              Why Choose NED Canteen? 🚀
            </h2>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {[
                { title: "📱 Easy Ordering", desc: "Order food from your favorite canteens with just a few clicks." },
                { title: "⏱ Real-time Tracking", desc: "Track your orders in real-time and know exactly when your food will be ready." },
                { title: "💰 Affordable Prices", desc: "Enjoy student-friendly prices and occasional discounts." },
                { title: "🍽 Variety of Options", desc: "Choose from multiple canteens and diverse menu options." },
                { title: "📊 Order History", desc: "Keep track of your past orders and favorite meals." },
                { title: "🌱 Hygienic Food", desc: "All partner canteens maintain high standards of hygiene and quality." },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, x: 5 }}
                  className="flex items-start bg-orange-50 p-4 rounded-lg hover:bg-orange-100 transition"
                >
                  <div className="bg-white p-3 rounded-full mr-4 shadow">
                    <span className="text-xl">{feature.title.split(" ")[0]}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  );
}
