import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { canteens } from "../../data/mockData";
import AdminSidebar from "../../components/admin/AdminSidebar";
import MenuItemForm from "../../components/admin/MenuItemForm";
import MenuItemsTable from "../../components/admin/MenuItemsTable";
import Footer from "../../components/common/Footer";
import { motion, AnimatePresence } from "framer-motion";

export default function ManageMenu() {
  const { canteenId } = useParams();
  const [currentCanteen, setCurrentCanteen] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay for animation purposes
    setTimeout(() => {
      const canteen = canteens.find(c => c.id === parseInt(canteenId));
      if (canteen) {
        setCurrentCanteen(canteen);
        setMenuItems([...canteen.menu]); // Create a copy
      }
      setIsLoading(false);
    }, 800);
  }, [canteenId]);

  // Update both local state AND mock data
  const updateCanteenMenu = (updatedMenu) => {
    setMenuItems(updatedMenu);
    
    // Update the mock data as well
    const canteenIndex = canteens.findIndex(c => c.id === parseInt(canteenId));
    if (canteenIndex !== -1) {
      canteens[canteenIndex].menu = updatedMenu;
    }
  };

  const addMenuItem = (item) => {
    const newItem = {
      ...item,
      id: Math.max(0, ...menuItems.map(i => i.id)) + 1,
      available: true // Ensure availability is set
    };
    const updatedMenu = [...menuItems, newItem];
    updateCanteenMenu(updatedMenu);
    setShowForm(false);
  };

  const updateMenuItem = (updatedItem) => {
    const updatedMenu = menuItems.map(item => 
      item.id === updatedItem.id ? { ...item, ...updatedItem } : item
    );
    updateCanteenMenu(updatedMenu);
    setEditingItem(null);
    setShowForm(false);
  };

  const deleteMenuItem = (id) => {
    if (window.confirm("Are you sure you want to delete this menu item?")) {
      const updatedMenu = menuItems.filter(item => item.id !== id);
      updateCanteenMenu(updatedMenu);
    }
  };

  const toggleAvailability = (id) => {
    const updatedMenu = menuItems.map(item =>
      item.id === id ? { ...item, available: !item.available } : item
    );
    updateCanteenMenu(updatedMenu);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditingItem(null);
    setShowForm(false);
  };

  if (!currentCanteen && !isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-100 via-gray-100 to-blue-100 flex">
        <AdminSidebar />
        <div className="flex-1 p-8 flex items-center justify-center">
          <p className="text-gray-600 text-lg">Canteen not found</p>
        </div>
      </div>
    );
  }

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

  const buttonVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.05 },
    tap: { scale: 0.95 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-gray-100 to-blue-100 flex flex-col">
      <div className="flex flex-1">
        <AdminSidebar />
        
        <div className="flex-1 p-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-6"
          >
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-800">
                  Manage {currentCanteen?.name || "Canteen"} Menu 🍽️
                </h2>
                <p className="text-gray-600 mt-2">
                  Add, edit, or remove items from {currentCanteen?.name || "the canteen"}'s menu
                </p>
              </div>
              <AnimatePresence mode="wait">
                {!showForm && (
                  <motion.button
                    key="add-button"
                    variants={buttonVariants}
                    initial="rest"
                    whileHover="hover"
                    whileTap="tap"
                    onClick={() => setShowForm(true)}
                    className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-3 rounded-lg font-semibold transition-all flex items-center shadow-md"
                    exit={{ opacity: 0, scale: 0.5 }}
                  >
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="mr-2"
                    >
                      +
                    </motion.span>
                    Add New Item
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            {showForm ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <MenuItemForm
                  item={editingItem}
                  onSubmit={editingItem ? updateMenuItem : addMenuItem}
                  onCancel={handleCancel}
                />
              </motion.div>
            ) : (
              <motion.div
                key="table"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {isLoading ? (
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="animate-pulse space-y-4">
                      <div className="h-8 bg-gray-200 rounded w-1/3"></div>
                      <div className="h-4 bg-gray-200 rounded w-full"></div>
                      <div className="h-4 bg-gray-200 rounded w-full"></div>
                      <div className="h-4 bg-gray-200 rounded w-full"></div>
                      <div className="h-4 bg-gray-200 rounded w-full"></div>
                    </div>
                  </div>
                ) : (
                  <MenuItemsTable
                    menuItems={menuItems}
                    onEdit={handleEdit}
                    onDelete={deleteMenuItem}
                    onToggleAvailability={toggleAvailability}
                  />
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <Footer />
      </motion.div>
    </div>
  );
}