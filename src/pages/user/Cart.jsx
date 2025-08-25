// src/pages/user/Cart.jsx
import { useState } from "react";
import { useOrders } from "../../context/OrderContext";
import useCart from "../../hooks/useCart";
import { formatCurrency } from "../../utils/formatCurrency";
import UserSidebar from "../../components/user/UserSidebar";
import Footer from "../../components/common/Footer";
import { Plus, Minus, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion"; // ✅ Added AnimatePresence

export default function Cart() {
  const { cart, total, removeFromCart, updateQuantity, clearCart } = useCart();
  const { addOrders } = useOrders();
  const [showPopup, setShowPopup] = useState(false);

  const handleCheckout = () => {
    if (cart.length === 0) return;

    // Group items by canteenId
    const grouped = cart.reduce((acc, item) => {
      if (!acc[item.canteenId]) {
        acc[item.canteenId] = {
          canteenId: item.canteenId,
          canteenName: item.canteen || "Unknown Canteen",
          items: [],
        };
      }
      acc[item.canteenId].items.push(item);
      return acc;
    }, {});

    // Save grouped orders
    Object.values(grouped).forEach(({ canteenId, canteenName, items }) => {
      const newOrder = {
        id: Date.now() + Math.random(),
        canteenId,
        canteenName,
        items,
        total: items.reduce(
          (sum, i) => sum + Number(i.price) * Number(i.quantity),
          0
        ),
        date: new Date().toLocaleString(),
        status: "Pending",
      };
      addOrders(newOrder);
    });

    clearCart();
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-gray-100 to-blue-100 flex flex-col">
      <UserSidebar />

      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Your Cart 🛒</h2>

          {cart.length === 0 ? (
            <div className="bg-white p-8 rounded-lg shadow text-center">
              <p className="text-gray-600 text-lg">Cart is empty 😢</p>
              <p className="text-gray-500 mt-2">
                Add some delicious items from our canteens!
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <motion.div
                    key={item.id}
                    whileHover={{ scale: 1.02 }}
                    className="flex justify-between items-center p-6 border rounded-lg bg-white shadow-lg"
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{item.name}</h3>
                      <p className="text-gray-600">
                        {formatCurrency(Number(item.price))} • {item.canteen}
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="p-2 bg-gray-200 rounded-full hover:bg-gray-300"
                      >
                        <Minus size={16} />
                      </button>

                      <span className="font-semibold">{item.quantity}</span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="p-2 bg-gray-200 rounded-full hover:bg-gray-300"
                      >
                        <Plus size={16} />
                      </button>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="text-right font-bold text-2xl text-orange-600 mb-4">
                  Total: {formatCurrency(total)}
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCheckout}
                  className="w-full bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg text-lg font-semibold transition-colors"
                >
                  Checkout Now 🚀
                </motion.button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="mt-auto">
        <Footer />
      </div>

      {/* ✅ Animated Order confirmation popup */}
<AnimatePresence>
  {showPopup && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.5, opacity: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="bg-white p-10 rounded-3xl shadow-2xl text-center relative overflow-hidden"
      >
        {/* Glowing gradient ring behind rider */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-green-400 via-yellow-300 to-orange-400 opacity-30 blur-3xl"
          animate={{ rotate: [0, 360] }}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
        />

        {/* Rider Image with wobble + rotation */}
        <motion.img
          src="/rider.jpeg"
          alt="Order Placed"
          className="w-32 h-32 mx-auto relative z-10"
          animate={{
            x: [-20, 20, -20],
            rotate: [-5, 5, -5],
          }}
          transition={{ repeat: Infinity, duration: 2.5 }}
        />

        {/* Text Content */}
        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-extrabold text-green-600 mt-6"
        >
          ✅ Order Placed!
        </motion.h2>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-3 text-gray-700 text-lg"
        >
          Your food is on the way 🍔 🚴
        </motion.p>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

    </div>
  );
}
