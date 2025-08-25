// src/pages/user/Orders.jsx
import { useOrders } from "../../context/OrderContext";
import { formatCurrency } from "../../utils/formatCurrency";
import UserSidebar from "../../components/user/UserSidebar";
import Footer from "../../components/common/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Package, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  ChefHat,
  Calendar,
  Receipt 
} from "lucide-react";

export default function Orders() {
  const { orders } = useOrders();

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


  const cardVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    },
    hover: {
      scale: 1.02,
      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "preparing":
        return <ChefHat className="w-5 h-5 text-blue-600" />;
      case "pending":
        return <Clock className="w-5 h-5 text-yellow-600" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "preparing":
        return "bg-blue-100 text-blue-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-gray-100 to-blue-100 flex flex-col">
      {/* Sidebar */}
      <UserSidebar />
      
      {/* Main content */}
      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center mb-8"
          >
            <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mr-4">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Order History</h2>
              <p className="text-gray-600">Your delicious journey through time</p>
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            {orders.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white p-8 rounded-xl shadow-lg text-center"
              >
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="w-10 h-10 text-gray-400" />
                </div>
                <p className="text-gray-600 text-lg mb-2">No orders yet 😢</p>
                <p className="text-gray-500 mb-4">Your culinary adventure awaits!</p>
              </motion.div>
            ) : (
              <motion.div
                key="orders"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                {orders.map((order, index) => (
  <motion.div
    key={order.id || index}
    variants={cardVariants}
    initial="hidden"
    animate="visible"
    whileHover="hover"
    className="p-6 border rounded-xl shadow-lg bg-white space-y-4"
                  >
                    {/* Header */}
                    <div className="flex justify-between items-start">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                          <Receipt className="w-5 h-5 text-orange-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-xl text-gray-800">
                            {order.canteenName || "Unknown Canteen"}
                          </h3>
                          <p className="text-sm text-gray-500">Order #{order.id?.toString().slice(-6) || index + 1}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {getStatusIcon(order.status)}
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                          {order.status || "Processing"}
                        </span>
                      </div>
                    </div>

                    {/* Order Details */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="flex items-center text-gray-600">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span className="text-sm">{order.date || new Date().toLocaleString()}</span>
                      </div>
                      
                      <div className="flex items-center text-gray-600">
                        <Package className="w-4 h-4 mr-2" />
                        <span className="text-sm">{order.items.length} item{order.items.length !== 1 ? 's' : ''}</span>
                      </div>
                    </div>

                    {/* Items List */}
                    <div className="border-t pt-4">
                      <h4 className="font-semibold text-gray-700 mb-3">Items Ordered:</h4>
                      <ul className="space-y-2">
                        {order.items.map((item, itemIndex) => (
                          <motion.li
                            key={item.id || itemIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: itemIndex * 0.1 }}
                            className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0"
                          >
                            <div className="flex items-center">
                              <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                              <span className="text-gray-700">
                                {item.quantity} × {item.name}
                              </span>
                            </div>
                            <span className="font-semibold text-gray-800">
                              {formatCurrency(Number(item.price) * Number(item.quantity))}
                            </span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    {/* Total */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="border-t pt-4"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-semibold text-gray-800">Total Amount:</span>
                        <span className="text-xl font-bold text-orange-600">
                          {formatCurrency(Number(order.total))}
                        </span>
                      </div>
                    </motion.div>

                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  );
}
