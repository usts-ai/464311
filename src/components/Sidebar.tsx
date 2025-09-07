import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiHome, 
  FiSearch, 
  FiDatabase, 
  FiSettings, 
  FiHelpCircle, 
  FiLogOut,
  FiMenu,
  FiX
} from 'react-icons/fi';

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar }) => {
  const [activeItem, setActiveItem] = useState('Tableau de bord');

  const menuItems = [
    { name: 'Tableau de bord', icon: <FiHome size={20} /> },
    { name: 'Recherche', icon: <FiSearch size={20} /> },
    { name: 'Données extraites', icon: <FiDatabase size={20} /> },
    { name: 'Paramètres', icon: <FiSettings size={20} /> },
    { name: 'Aide', icon: <FiHelpCircle size={20} /> }
  ];

  const handleItemClick = (name: string) => {
    setActiveItem(name);
  };

  const sidebarVariants = {
    open: {
      width: ['0%', '250px'],
      transition: { 
        duration: 0.4,
        ease: "easeInOut"
      }
    },
    closed: {
      width: ['250px', '0%'],
      transition: { 
        duration: 0.4,
        ease: "easeInOut"
      }
    }
  };

  return (
    <>
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button 
          onClick={toggleSidebar}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0] shadow-lg text-white"
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      <motion.div 
        className="fixed top-0 left-0 h-screen bg-gradient-to-b from-[#1A1A2E] to-[#16213E] text-white shadow-xl z-40 overflow-hidden md:block"
        animate={isOpen ? "open" : "closed"}
        variants={sidebarVariants}
        initial={false}
      >
        <div className="flex flex-col h-full">
          <div className="p-4 mb-6 mt-4">
            <h2 className="text-2xl font-bold text-[#40E0D0] flex items-center gap-2">
              <span className="bg-[#40E0D0] text-[#1A1A2E] w-8 h-8 flex items-center justify-center rounded">S</span>
              crapIO
            </h2>
          </div>

          <div className="flex-1 px-3">
            {menuItems.map((item) => (
              <motion.div
                key={item.name}
                onClick={() => handleItemClick(item.name)}
                className={`flex items-center gap-3 p-3 mb-2 cursor-pointer rounded-lg transition-colors ${
                  activeItem === item.name 
                    ? 'bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white' 
                    : 'hover:bg-[#2C3E50] text-gray-300'
                }`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {item.icon}
                <span>{item.name}</span>
                {activeItem === item.name && (
                  <motion.div 
                    className="w-1 h-6 bg-white absolute right-0 rounded-l"
                    layoutId="activeIndicator"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </motion.div>
            ))}
          </div>

          <div className="p-4 mt-auto">
            <motion.div
              className="flex items-center gap-3 p-3 cursor-pointer rounded-lg hover:bg-[#2C3E50] text-gray-300"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <FiLogOut size={20} />
              <span>Déconnexion</span>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden" 
          onClick={toggleSidebar}
        />
      )}
    </>
  );
};

export default Sidebar;
