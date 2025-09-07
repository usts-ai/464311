import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiBell, FiUser } from 'react-icons/fi';

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  const [notifications, setNotifications] = useState(3);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      className={`fixed w-full top-0 z-30 px-4 md:px-6 py-3 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#1A1A2E]/95 backdrop-blur-md shadow-lg' 
          : 'bg-[#1A1A2E]'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Logo - Visible only on medium screens and above where sidebar might be collapsed */}
          <div className="hidden md:flex items-center gap-2">
            <span className="bg-[#40E0D0] text-[#1A1A2E] w-8 h-8 flex items-center justify-center rounded font-bold">S</span>
            <span className="text-xl font-bold text-[#40E0D0]">crapIO</span>
          </div>
        </div>

        {/* Recherche */}
        <div className="flex-1 max-w-xl mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Rechercher des clubs de fitness..."
              className="w-full bg-[#242444] text-white py-2 pl-10 pr-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#40E0D0] transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          </div>
        </div>

        {/* Notifications et Profil */}
        <div className="flex items-center gap-4">
          <motion.div 
            className="relative"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FiBell className="text-white cursor-pointer" size={22} />
            {notifications > 0 && (
              <motion.div 
                className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                {notifications}
              </motion.div>
            )}
          </motion.div>

          <motion.div 
            className="flex items-center gap-2 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0] flex items-center justify-center">
              <FiUser className="text-white" size={18} />
            </div>
            <span className="text-white text-sm hidden md:block">Admin</span>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
