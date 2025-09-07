import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiBarChart2, FiMail, FiGlobe, FiPieChart, FiTrendingUp } from 'react-icons/fi';
import StatCard from '../components/StatCard';
import { 
  ChartCard, 
  ScrapingLineChart, 
  CategoryDistribution, 
  DataQualityChart 
} from '../components/ChartComponents';
import ScrapedDataTable from '../components/ScrapedDataTable';
import { mockScrapedBusinesses, mockScrapingStats } from '../data/scrapingData';

const Dashboard: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Simulating data loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#0A0A1B]">
        <div className="flex flex-col items-center">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 2,
              ease: "easeInOut",
              repeat: Infinity,
            }}
            className="w-16 h-16 rounded-full border-t-4 border-b-4 border-[#40E0D0]"
          />
          <p className="text-[#40E0D0] mt-4 text-xl font-medium">Chargement du tableau de bord...</p>
        </div>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  return (
    <motion.div 
      className="py-6 px-4 md:px-6 bg-[#0A0A1B] min-h-screen"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Titre du tableau de bord */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-white">Tableau de bord</h1>
        <p className="text-gray-400 mt-2">
          Bienvenue sur l'application de scraping de fiches Google My Business
        </p>
      </motion.div>

      {/* Cartes statistiques */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total d'établissements"
          value={mockScrapingStats.totalScraped}
          icon={<FiBarChart2 size={24} className="text-blue-500" />}
          trend={{ value: 12.8, isPositive: true }}
          color="border-l-blue-500"
          delay={0}
        />
        <StatCard
          title="Avec email"
          value={mockScrapingStats.withEmail}
          icon={<FiMail size={24} className="text-purple-500" />}
          trend={{ value: 8.2, isPositive: true }}
          color="border-l-purple-500"
          delay={1}
        />
        <StatCard
          title="Avec site web"
          value={mockScrapingStats.withWebsite}
          icon={<FiGlobe size={24} className="text-teal-500" />}
          trend={{ value: 5.3, isPositive: true }}
          color="border-l-teal-500"
          delay={2}
        />
        <StatCard
          title="Taux de succès"
          value={`${mockScrapingStats.scrapingSuccessRate}%`}
          icon={<FiTrendingUp size={24} className="text-green-500" />}
          trend={{ value: 2.4, isPositive: true }}
          color="border-l-green-500"
          delay={3}
        />
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <ChartCard title="Activité de scraping (7 derniers jours)" delay={4}>
            <ScrapingLineChart data={mockScrapingStats.dailyScrapingData} />
          </ChartCard>
        </div>
        <div>
          <ChartCard title="Distribution par catégorie" delay={5}>
            <CategoryDistribution data={mockScrapingStats.byCategory} />
          </ChartCard>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <ChartCard title="Qualité des données" delay={6}>
          <DataQualityChart 
            withEmail={mockScrapingStats.withEmail} 
            withWebsite={mockScrapingStats.withWebsite}
            total={mockScrapingStats.totalScraped}
          />
        </ChartCard>
        
        <motion.div
          className="bg-[#1A1A2E] rounded-xl shadow-lg p-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <h3 className="text-white text-lg font-semibold mb-4">Recherche rapide</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Catégorie d'établissement</label>
              <select className="w-full bg-[#242444] text-white py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#40E0D0] transition-all border border-gray-700">
                <option>Club de fitness</option>
                <option>Centre de bien-être</option>
                <option>Studio de yoga</option>
                <option>Salle de sport</option>
              </select>
            </div>
            
            <div>
              <label className="block text-gray-400 text-sm mb-2">Localisation</label>
              <select className="w-full bg-[#242444] text-white py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#40E0D0] transition-all border border-gray-700">
                <option>France</option>
                <option>Paris</option>
                <option>Lyon</option>
                <option>Marseille</option>
                <option>Bordeaux</option>
              </select>
            </div>
            
            <div className="flex items-center space-x-3">
              <input 
                type="checkbox" 
                id="withEmail" 
                className="w-4 h-4 accent-[#40E0D0]"
              />
              <label htmlFor="withEmail" className="text-gray-300 text-sm">Uniquement avec email</label>
            </div>
            
            <motion.button
              className="w-full py-3 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white font-medium rounded-lg shadow-lg shadow-blue-500/20"
              whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(0, 123, 255, 0.4)" }}
              whileTap={{ scale: 0.98 }}
            >
              Lancer la recherche
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Tableau des résultats */}
      <ScrapedDataTable data={mockScrapedBusinesses} />
      
      {/* Bouton d'action */}
      <motion.div
        className="fixed bottom-8 right-8"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 1 
        }}
      >
        <motion.button
          className="w-14 h-14 rounded-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0] flex items-center justify-center shadow-lg shadow-blue-500/30"
          whileHover={{ 
            scale: 1.1,
            boxShadow: "0 10px 25px -5px rgba(0, 123, 255, 0.5)",
          }}
          whileTap={{ scale: 0.9 }}
        >
          <FiBarChart2 size={24} className="text-white" />
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
