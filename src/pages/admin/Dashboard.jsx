import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { canteens } from "../../data/mockData";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "../../components/admin/AdminSidebar";
import AnalyticsCard from "../../components/admin/AnalyticsCard";
import { Utensils, DollarSign, Store, Users, ChevronRight, TrendingUp } from "lucide-react";
import Footer from "../../components/common/Footer";
import { motion, AnimatePresence } from "framer-motion";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100
    }
  }
};

const cardHoverVariants = {
  rest: { 
    scale: 1,
    y: 0,
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
  },
  hover: { 
    scale: 1.03,
    y: -5,
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    transition: {
      type: "spring",
      stiffness: 300
    }
  }
};

const buttonHoverVariants = {
  rest: { scale: 1 },
  hover: { scale: 1.02 },
  tap: { scale: 0.98 }
};

export default function Dashboard() {
  const { canteenId } = useParams();
  const navigate = useNavigate();
  const [currentCanteen, setCurrentCanteen] = useState(null);
  const [stats, setStats] = useState({
    ordersToday: 0,
    revenue: 0,
    popularItems: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const canteen = canteens.find(c => c.id === parseInt(canteenId));
    if (canteen) {
      setCurrentCanteen(canteen);
      // Simulate loading delay for animation
      setTimeout(() => {
        setStats({
          ordersToday: Math.floor(Math.random() * 50) + 20,
          revenue: Math.floor(Math.random() * 1000) + 500,
          popularItems: canteen.menu.slice(0, 3)
        });
        setLoading(false);
      }, 800);
    }
  }, [canteenId]);

  if (!currentCanteen) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-100 via-gray-100 to-blue-100 flex">
        <AdminSidebar />
        <div className="flex-1 p-8 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gray-600 text-lg"
          >
            <div className="flex items-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 border-t-2 border-blue-500 rounded-full mr-2"
              ></motion.div>
              Loading...
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-orange-100 via-gray-100 to-blue-100">
      <div className="flex flex-1">
        <AdminSidebar />

        {/* Main content */}
        <div className="flex-1 p-8 flex flex-col overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-6"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {currentCanteen.name} Dashboard 📊
            </h2>
            <p className="text-gray-600">
              Welcome to your canteen management dashboard
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-3 gap-6 mb-8"
          >
            <motion.div variants={itemVariants}>
              <AnalyticsCard 
                title="Orders Today" 
                value={stats.ordersToday.toString()} 
                icon={Utensils}
                color="bg-orange-100"
                trend="+12%"
                loading={loading}
              />
            </motion.div>
            <motion.div variants={itemVariants}>
              <AnalyticsCard 
                title="Revenue" 
                value={`Rs ${stats.revenue}`} 
                icon={DollarSign}
                color="bg-green-100"
                trend="+8%"
                loading={loading}
              />
            </motion.div>
            <motion.div variants={itemVariants}>
              <AnalyticsCard 
                title="Menu Items" 
                value={currentCanteen.menu.length.toString()} 
                icon={Store}
                color="bg-blue-100"
                loading={loading}
              />
            </motion.div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 flex-1">
            {/* Popular Items */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="text-xl font-semibold mb-4 text-gray-800 flex items-center">
                Popular Items
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="ml-2 text-orange-500"
                >
                  🔥
                </motion.span>
              </h3>
              {stats.popularItems.length > 0 ? (
                <div className="space-y-3">
                  {stats.popularItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                      whileHover={{ scale: 1.02 }}
                    >
                      <span className="font-medium">
                        {index + 1}. {item.name}
                      </span>
                      <div className="flex items-center">
                        <span className="text-sm text-gray-600 mr-2">
                          {Math.floor(Math.random() * 20) + 5} orders
                        </span>
                        <TrendingUp className="h-4 w-4 text-green-500" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600">No popular items yet</p>
              )}
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <motion.button
                  variants={buttonHoverVariants}
                  initial="rest"
                  whileHover="hover"
                  whileTap="tap"
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-3 rounded-lg font-semibold transition-all flex items-center justify-center"
                  onClick={() => navigate(`/admin/${canteenId}/manage`)}
                >
                  <span>🍽️ Manage Menu</span>
                  <motion.span
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 500 }}
                  >
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </motion.span>
                </motion.button>
                
                <motion.button
                  variants={buttonHoverVariants}
                  initial="rest"
                  whileHover="hover"
                  whileTap="tap"
                  className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white py-3 rounded-lg font-semibold transition-all flex items-center justify-center"
                >
                  <span>📦 View Orders</span>
                  <motion.span
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 500 }}
                  >
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </motion.span>
                </motion.button>
                
                <motion.button
                  variants={buttonHoverVariants}
                  initial="rest"
                  whileHover="hover"
                  whileTap="tap"
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-3 rounded-lg font-semibold transition-all flex items-center justify-center"
                >
                  <span>📊 Generate Report</span>
                  <motion.span
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 500 }}
                  >
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </motion.span>
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Footer with subtle animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <Footer />
      </motion.div>
    </div>
  );
}