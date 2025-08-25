import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import UserSidebar from "../../components/user/UserSidebar";
import Footer from "../../components/common/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Edit3, 
  Save, 
  X, 
  User, 
  Mail, 
  Phone, 
  Star, 
  Shield,
  Heart,
  ChevronRight
} from "lucide-react";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: user?.username || "",
    email: user?.email || "",
    phone: user?.phone || "",
    preferences: user?.preferences || ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    if (formData.username.trim() === "") {
      alert("Username cannot be empty");
      return;
    }

    updateProfile(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      username: user?.username || "",
      email: user?.email || "",
      phone: user?.phone || "",
      preferences: user?.preferences || ""
    });
    setIsEditing(false);
  };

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

  const cardVariants = {
    hidden: { scale: 0.95, opacity: 0 },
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
      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
      transition: {
        type: "spring",
        stiffness: 400
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-gray-100 to-blue-100 flex flex-col">
      <UserSidebar />

      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-between items-center mb-8"
          >
            <div className="flex items-center">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mr-4">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Profile</h1>
                <p className="text-gray-600">Manage your account settings</p>
              </div>
            </div>
            
            {!isEditing && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsEditing(true)}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2"
              >
                <Edit3 size={18} />
                Edit Profile
              </motion.button>
            )}
          </motion.div>

          {/* Profile Card */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="bg-white rounded-2xl shadow-xl p-8 mb-8"
          >
            <div className="space-y-6">
              {/* Avatar Section */}
              <motion.div variants={itemVariants} className="flex items-center">
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                    {user?.username?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  {isEditing && (
                    <div className="absolute -bottom-2 -right-2 bg-blue-500 rounded-full p-2">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
                <div className="ml-6">
                  {isEditing ? (
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleInputChange}
                      className="text-2xl font-bold border-2 border-orange-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
                    />
                  ) : (
                    <h2 className="text-2xl font-bold text-gray-800">{user?.username}</h2>
                  )}
                  <div className="flex items-center mt-1">
                    <Shield className="w-4 h-4 text-gray-400 mr-2" />
                    <span className="text-gray-600 capitalize">{user?.role}</span>
                  </div>
                </div>
              </motion.div>

              {/* Account Details */}
              <motion.div variants={itemVariants} className="border-t pt-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
                  <User className="w-5 h-5 mr-2 text-orange-500" />
                  Account Details
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Username */}
                  <motion.div variants={itemVariants} className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-100">
                    <div className="flex items-center mb-3">
                      <User className="w-5 h-5 text-orange-500 mr-2" />
                      <p className="text-sm font-medium text-gray-500">Username</p>
                    </div>
                    {isEditing ? (
                      <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleInputChange}
                        className="w-full text-lg font-semibold text-gray-800 bg-transparent border-2 border-orange-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500"
                      />
                    ) : (
                      <p className="text-lg font-semibold text-gray-800">{user?.username}</p>
                    )}
                  </motion.div>

                  {/* Email */}
                  <motion.div variants={itemVariants} className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-100">
                    <div className="flex items-center mb-3">
                      <Mail className="w-5 h-5 text-orange-500 mr-2" />
                      <p className="text-sm font-medium text-gray-500">Email</p>
                    </div>
                    {isEditing ? (
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full text-lg font-semibold text-gray-800 bg-transparent border-2 border-orange-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500"
                        placeholder="Enter your email"
                      />
                    ) : (
                      <p className="text-lg font-semibold text-gray-800">{user?.email || "Not set"}</p>
                    )}
                  </motion.div>

                  {/* Phone */}
                  <motion.div variants={itemVariants} className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-100">
                    <div className="flex items-center mb-3">
                      <Phone className="w-5 h-5 text-orange-500 mr-2" />
                      <p className="text-sm font-medium text-gray-500">Phone</p>
                    </div>
                    {isEditing ? (
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full text-lg font-semibold text-gray-800 bg-transparent border-2 border-orange-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500"
                        placeholder="Enter your phone"
                      />
                    ) : (
                      <p className="text-lg font-semibold text-gray-800">{user?.phone || "Not set"}</p>
                    )}
                  </motion.div>

                  {/* Role */}
                  <motion.div variants={itemVariants} className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-100">
                    <div className="flex items-center mb-3">
                      <Shield className="w-5 h-5 text-orange-500 mr-2" />
                      <p className="text-sm font-medium text-gray-500">Role</p>
                    </div>
                    <p className="text-lg font-semibold text-gray-800 capitalize">{user?.role}</p>
                  </motion.div>
                </div>

                {/* Preferences */}
                {isEditing && (
                  <motion.div variants={itemVariants} className="mt-6 bg-gradient-to-br from-orange-50 to-white p-6 rounded-xl border border-orange-100">
                    <div className="flex items-center mb-3">
                      <Heart className="w-5 h-5 text-orange-500 mr-2" />
                      <p className="text-sm font-medium text-gray-500">Food Preferences</p>
                    </div>
                    <textarea
                      name="preferences"
                      value={formData.preferences}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full text-gray-800 bg-transparent border-2 border-orange-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 resize-none"
                      placeholder="E.g., Vegetarian, No spicy food, Allergy to nuts..."
                    />
                  </motion.div>
                )}
              </motion.div>

              {/* Action Buttons */}
              <AnimatePresence>
                {isEditing && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="flex gap-4 pt-6 border-t"
                  >
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSave}
                      className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl font-semibold flex items-center gap-2"
                    >
                      <Save size={18} />
                      Save Changes
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleCancel}
                      className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 rounded-xl font-semibold flex items-center gap-2"
                    >
                      <X size={18} />
                      Cancel
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Additional Sections */}
          <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Preferences Display */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl p-6">
              <div className="flex items-center mb-4">
                <Heart className="w-6 h-6 text-orange-500 mr-2" />
                <h3 className="text-xl font-semibold text-gray-800">Preferences</h3>
              </div>
              {user?.preferences ? (
                <div>
                  <p className="text-gray-600 mb-3">Your food preferences:</p>
                  <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                    <p className="text-gray-800">{user.preferences}</p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Heart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-600">No preferences set yet</p>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="text-orange-500 hover:text-orange-600 font-medium mt-2"
                  >
                    Set preferences →
                  </button>
                </div>
              )}
            </motion.div>

            {/* Account Stats */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl p-6">
              <div className="flex items-center mb-4">
                <Star className="w-6 h-6 text-orange-500 mr-2" />
                <h3 className="text-xl font-semibold text-gray-800">Account Stats</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Member since</span>
                  <span className="font-semibold">2024</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Status</span>
                  <span className="font-semibold text-green-600">Active</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Role</span>
                  <span className="font-semibold capitalize">{user?.role}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  );
}