import { useParams, useNavigate } from "react-router-dom";
import { canteens } from "../../data/mockData";
import useCart from "../../hooks/useCart";
import { formatCurrency } from "../../utils/formatCurrency";
import UserSidebar from "../../components/user/UserSidebar";
import Footer from "../../components/common/Footer";
import { motion } from "framer-motion";

export default function CanteenPage() {
  const { slug } = useParams();
  const canteen = canteens.find((c) => c.slug === slug);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  if (!canteen) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-100 via-gray-100 to-blue-100 flex flex-col">
        <UserSidebar />
        <div className="flex-1 p-6 flex items-center justify-center">
          <motion.h2
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="text-center text-red-500 text-3xl font-bold"
          >
            🚫 Canteen Not Found 😢
          </motion.h2>
        </div>
      </div>
    );
  }

  // ✅ add item and navigate to Cart page
  const handleAddToCart = (item) => {
    addToCart(item, canteen.name);
    navigate("/cart");
  };

  // Animation variants
  const fadeUp = {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-gray-100 to-blue-100 flex flex-col">
      {/* Sidebar */}
      <UserSidebar />

      {/* Main content */}
      <div className="flex-1 p-6">
        <div className="max-w-6xl mx-auto">
          {/* About Section */}
          <motion.section
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mb-8 bg-white rounded-2xl shadow-xl p-10 relative overflow-hidden"
          >
            {/* Background Accent */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-orange-200 via-yellow-100 to-pink-200 opacity-30 blur-3xl"
              animate={{ rotate: [0, 360] }}
              transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
            />

            <h1 className="text-4xl font-extrabold mb-6 text-orange-600 relative z-10">
              About {canteen.name} 🏫
            </h1>
            <p className="text-gray-700 text-lg leading-relaxed relative z-10">
              {canteen.description}
            </p>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4 mt-6 text-gray-800 font-medium relative z-10"
            >
              <span className="bg-orange-100 px-5 py-2 rounded-full shadow">
                ⭐ Rating: {canteen.rating}/5
              </span>
              <span className="bg-blue-100 px-5 py-2 rounded-full shadow">
                🍽 Orders: {canteen.orders}+
              </span>
              <span className="bg-green-100 px-5 py-2 rounded-full shadow">
                📂 Category: {canteen.category}
              </span>
            </motion.div>
          </motion.section>

          {/* Menu Section */}
          <section>
            <h1 className="text-4xl font-bold mb-8 text-gray-800">
              {canteen.name} Menu 🍴
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {canteen.menu.map((item, i) => (
                <motion.div
                  key={item.id}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: i * 0.15 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="p-6 border rounded-2xl shadow-lg bg-white relative overflow-hidden"
                >
                  {/* Glow Accent */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-orange-200 via-pink-200 to-yellow-100 opacity-20 blur-2xl"
                    animate={{ rotate: [0, 360] }}
                    transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                  />

                  <h3 className="font-bold text-xl mb-2 text-gray-900 relative z-10">
                    {item.name}
                  </h3>
                  <p className="text-orange-600 font-extrabold text-lg mb-4 relative z-10">
                    💰 {formatCurrency(item.price)}
                  </p>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleAddToCart(item)}
                    className="w-full bg-orange-500 text-white px-5 py-3 rounded-lg hover:bg-orange-600 transition-colors font-semibold relative z-10 shadow-md"
                  >
                    Add to Cart 🛒
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  );
}
