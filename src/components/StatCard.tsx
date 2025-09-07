import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color: string;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  icon, 
  trend, 
  color,
  delay = 0 
}) => {
  return (
    <motion.div 
      className={`bg-[#1A1A2E] rounded-xl shadow-lg p-5 border-l-4 ${color}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-400 text-sm mb-1">{title}</p>
          <h3 className="text-white text-2xl font-bold">{value}</h3>
          
          {trend && (
            <div className="flex items-center mt-2">
              <span 
                className={`text-sm ${
                  trend.isPositive ? 'text-green-400' : 'text-red-400'
                }`}
              >
                {trend.isPositive ? '+' : ''}{trend.value}%
              </span>
              <span className="text-gray-400 text-xs ml-1">vs sem. précédente</span>
            </div>
          )}
        </div>
        
        <div className={`p-3 rounded-lg ${color.replace('border-l', 'bg').replace('-500', '-500/20')}`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
