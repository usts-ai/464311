import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ScrapedBusiness } from '../data/scrapingData';
import { FiDownload, FiMail, FiGlobe, FiStar, FiChevronDown, FiChevronUp, FiFilter } from 'react-icons/fi';

interface ScrapedDataTableProps {
  data: ScrapedBusiness[];
}

const ScrapedDataTable: React.FC<ScrapedDataTableProps> = ({ data }) => {
  const [sortField, setSortField] = useState<keyof ScrapedBusiness>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [filterEmail, setFilterEmail] = useState(false);
  const [filterWebsite, setFilterWebsite] = useState(false);
  const [visibleRows, setVisibleRows] = useState(5);

  const handleSort = (field: keyof ScrapedBusiness) => {
    if (field === sortField) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getSortIcon = (field: keyof ScrapedBusiness) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc' ? <FiChevronUp /> : <FiChevronDown />;
  };

  const filteredData = data.filter((item) => {
    if (filterEmail && !item.email) return false;
    if (filterWebsite && !item.website) return false;
    return true;
  });

  const sortedData = [...filteredData].sort((a, b) => {
    if (a[sortField] === null) return 1;
    if (b[sortField] === null) return -1;
    
    if (typeof a[sortField] === 'string' && typeof b[sortField] === 'string') {
      return sortDirection === 'asc' 
        ? (a[sortField] as string).localeCompare(b[sortField] as string)
        : (b[sortField] as string).localeCompare(a[sortField] as string);
    }
    
    return sortDirection === 'asc'
      ? Number(a[sortField]) - Number(b[sortField])
      : Number(b[sortField]) - Number(a[sortField]);
  });

  const displayedData = sortedData.slice(0, visibleRows);

  const handleLoadMore = () => {
    setVisibleRows(prev => Math.min(prev + 5, sortedData.length));
  };

  const tableHeaderClass = "px-4 py-2 text-left text-sm font-medium text-gray-400 cursor-pointer hover:text-white transition-colors";
  const tableDataClass = "px-4 py-3 whitespace-nowrap";
  
  return (
    <motion.div 
      className="bg-[#1A1A2E] rounded-xl shadow-lg overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <div className="p-4 border-b border-gray-800 flex justify-between items-center">
        <h3 className="text-white text-lg font-semibold">Dernières données extraites</h3>
        
        <div className="flex items-center gap-2">
          <motion.div
            className={`px-3 py-1 rounded-full text-sm flex items-center gap-1 cursor-pointer ${
              filterEmail ? 'bg-[#007BFF]/20 text-[#007BFF]' : 'bg-gray-800 text-gray-400'
            }`}
            onClick={() => setFilterEmail(!filterEmail)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiMail size={14} />
            <span>Email</span>
          </motion.div>
          
          <motion.div
            className={`px-3 py-1 rounded-full text-sm flex items-center gap-1 cursor-pointer ${
              filterWebsite ? 'bg-[#40E0D0]/20 text-[#40E0D0]' : 'bg-gray-800 text-gray-400'
            }`}
            onClick={() => setFilterWebsite(!filterWebsite)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiGlobe size={14} />
            <span>Site web</span>
          </motion.div>
          
          <motion.div
            className="w-8 h-8 flex items-center justify-center rounded-md bg-gray-800 text-gray-400 cursor-pointer"
            whileHover={{ scale: 1.1, backgroundColor: '#40E0D0', color: '#1A1A2E' }}
            whileTap={{ scale: 0.9 }}
          >
            <FiDownload size={18} />
          </motion.div>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#242444]">
            <tr>
              <th className={tableHeaderClass} onClick={() => handleSort('name')}>
                <div className="flex items-center gap-1">
                  Nom {getSortIcon('name')}
                </div>
              </th>
              <th className={tableHeaderClass} onClick={() => handleSort('phone')}>
                <div className="flex items-center gap-1">
                  Téléphone {getSortIcon('phone')}
                </div>
              </th>
              <th className={tableHeaderClass}>
                <div className="flex items-center gap-1">
                  Email
                </div>
              </th>
              <th className={tableHeaderClass}>
                <div className="flex items-center gap-1">
                  Site web
                </div>
              </th>
              <th className={tableHeaderClass} onClick={() => handleSort('rating')}>
                <div className="flex items-center gap-1">
                  Note {getSortIcon('rating')}
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {displayedData.map((business, index) => (
              <motion.tr 
                key={business.id}
                className="border-b border-gray-800 hover:bg-[#242444] transition-colors"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <td className={tableDataClass}>
                  <div className="flex items-center">
                    <span className="font-medium text-white">{business.name}</span>
                  </div>
                </td>
                <td className={tableDataClass}>
                  <span className="text-gray-300">{business.phone}</span>
                </td>
                <td className={tableDataClass}>
                  {business.email ? (
                    <span className="text-[#007BFF]">{business.email}</span>
                  ) : (
                    <span className="text-gray-500">Non disponible</span>
                  )}
                </td>
                <td className={tableDataClass}>
                  {business.website ? (
                    <a 
                      href="#" 
                      className="text-[#40E0D0] hover:underline"
                      onClick={(e) => e.preventDefault()}
                    >
                      {business.website.replace('https://', '')}
                    </a>
                  ) : (
                    <span className="text-gray-500">Non disponible</span>
                  )}
                </td>
                <td className={tableDataClass}>
                  <div className="flex items-center gap-1">
                    <FiStar className="text-yellow-400" size={14} />
                    <span className="text-white">{business.rating}</span>
                    <span className="text-gray-500 text-sm">({business.reviews})</span>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {visibleRows < sortedData.length && (
        <div className="p-3 text-center">
          <motion.button
            className="px-4 py-2 bg-[#242444] text-gray-300 rounded-lg hover:bg-[#007BFF] hover:text-white transition-colors"
            onClick={handleLoadMore}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Afficher plus
          </motion.button>
        </div>
      )}
    </motion.div>
  );
};

export default ScrapedDataTable;
