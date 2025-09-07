import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiTwitter, 
  FiLinkedin, 
  FiGithub, 
  FiMail, 
  FiArrowUp 
} from 'react-icons/fi';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.footer 
      className="bg-[#1A1A2E] text-white mt-8 border-t border-gray-800"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-[#40E0D0] text-[#1A1A2E] w-8 h-8 flex items-center justify-center rounded font-bold">
                S
              </span>
              <span className="text-xl font-bold text-[#40E0D0]">crapIO</span>
            </div>
            <p className="text-gray-400 text-sm max-w-md">
              Solution professionnelle de scraping de fiches Google My Business. 
              Récupérez facilement des données précises pour votre prospection commerciale.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-4 text-white">Produit</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-[#40E0D0] transition-colors">Fonctionnalités</a></li>
                <li><a href="#" className="hover:text-[#40E0D0] transition-colors">Tarifs</a></li>
                <li><a href="#" className="hover:text-[#40E0D0] transition-colors">API</a></li>
                <li><a href="#" className="hover:text-[#40E0D0] transition-colors">Intégrations</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4 text-white">Ressources</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-[#40E0D0] transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-[#40E0D0] transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-[#40E0D0] transition-colors">Tutoriels</a></li>
                <li><a href="#" className="hover:text-[#40E0D0] transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <h4 className="text-lg font-semibold mb-4 text-white">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-[#40E0D0] transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-[#40E0D0] transition-colors">Ventes</a></li>
                <li><a href="#" className="hover:text-[#40E0D0] transition-colors">Partenariats</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} ScrapIO. Tous droits réservés.
          </p>

          <div className="flex items-center space-x-4">
            <motion.a 
              href="#" 
              className="text-gray-400 hover:text-[#40E0D0] transition-colors"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiTwitter size={18} />
            </motion.a>
            <motion.a 
              href="#" 
              className="text-gray-400 hover:text-[#40E0D0] transition-colors"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiLinkedin size={18} />
            </motion.a>
            <motion.a 
              href="#" 
              className="text-gray-400 hover:text-[#40E0D0] transition-colors"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiGithub size={18} />
            </motion.a>
            <motion.a 
              href="#" 
              className="text-gray-400 hover:text-[#40E0D0] transition-colors"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiMail size={18} />
            </motion.a>
          </div>

          <motion.button
            className="mt-4 md:mt-0 w-10 h-10 rounded-full bg-[#242444] flex items-center justify-center text-white cursor-pointer"
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, backgroundColor: '#007BFF' }}
            whileTap={{ scale: 0.9 }}
            aria-label="Retour en haut"
          >
            <FiArrowUp size={18} />
          </motion.button>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
