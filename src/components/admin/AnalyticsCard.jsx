import { motion } from "framer-motion";
import { useState } from "react";

export default function AnalyticsCard({ 
  title, 
  value, 
  icon: Icon, 
  color = "bg-blue-100", 
  trend,
  loading = false 
}) {
  const [isHovered, setIsHovered] = useState(false);

  // Animation variants
  const cardVariants = {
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
        stiffness: 300,
        damping: 15
      }
    }
  };

  const iconVariants = {
    rest: { rotate: 0, scale: 1 },
    hover: { rotate: 5, scale: 1.1 },
    tap: { scale: 0.95 }
  };

  const valueVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        delay: 0.2
      }
    }
  };

  // Skeleton loader component
  const SkeletonLoader = () => (
    <div className="animate-pulse">
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
      <div className="h-6 bg-gray-300 rounded w-1/2 mb-2"></div>
      <div className="h-3 bg-gray-200 rounded w-2/3"></div>
    </div>
  );

  return (
    <motion.div
      variants={cardVariants}
      initial="rest"
      whileHover="hover"
      animate="rest"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="bg-white rounded-xl shadow-lg p-6 flex items-center space-x-4 overflow-hidden relative"
    >
      {/* Animated background element */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-transparent to-gray-50 opacity-0"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Icon with animation */}
      <motion.div 
        variants={iconVariants}
        whileHover="hover"
        whileTap="tap"
        className={`p-4 rounded-full ${color} flex items-center justify-center relative z-10`}
      >
        {Icon && <Icon className="w-6 h-6 text-gray-700" />}
        
        {/* Floating particles animation on hover */}
        {isHovered && (
          <>
            <motion.div
              className="absolute w-1 h-1 bg-blue-400 rounded-full"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                x: [-10, 0, 10],
                y: [-10, -15, -20]
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <motion.div
              className="absolute w-1 h-1 bg-blue-400 rounded-full"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                x: [5, 10, 15],
                y: [0, -5, -10]
              }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
            />
          </>
        )}
      </motion.div>
      
      <div className="flex-1 relative z-10">
        <p className="text-sm text-gray-600 mb-1">{title}</p>
        
        {loading ? (
          <SkeletonLoader />
        ) : (
          <>
            <motion.h3 
              key={value}
              variants={valueVariants}
              initial="hidden"
              animate="visible"
              className="text-2xl font-bold text-gray-800"
            >
              {value}
            </motion.h3>
            
            {trend && (
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className={`text-sm mt-1 flex items-center ${trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}
              >
                <motion.span
                  animate={{ 
                    scale: trend.startsWith('+') ? [1, 1.2, 1] : [1, 0.9, 1] 
                  }}
                  transition={{ duration: 0.5 }}
                >
                  {trend.startsWith('+') ? '↗' : '↘'}
                </motion.span>
                <span className="ml-1">{trend} from yesterday</span>
              </motion.p>
            )}
          </>
        )}
      </div>
    </motion.div>
  );
}