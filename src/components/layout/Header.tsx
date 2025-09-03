import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiAnchor, FiMenu, FiX, FiPhoneCall, FiCalendar, FiInfo } from 'react-icons/fi';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center"
        >
          <FiAnchor className={`text-3xl mr-2 ${scrolled ? 'text-blue-600' : 'text-white'}`} />
          <span className={`font-bold text-xl md:text-2xl ${scrolled ? 'text-blue-600' : 'text-white'}`}>
            Nautic Explorer
          </span>
        </motion.div>
        
        {/* Menu version desktop */}
        <div className="hidden md:flex space-x-6">
          {['Accueil', 'Excursions', 'À propos', 'Contact'].map((item, index) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`${scrolled ? 'text-gray-800' : 'text-white'} font-medium hover:text-blue-500 transition-colors`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              {item}
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="btn-primary px-4 py-2 rounded-full font-medium flex items-center"
          >
            <FiCalendar className="mr-2" /> Réserver
          </motion.button>
        </div>
        
        {/* Menu hamburger pour mobile */}
        <div className="block md:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 focus:outline-none ${scrolled ? 'text-blue-600' : 'text-white'}`}
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>
      
      {/* Menu mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white shadow-lg md:hidden"
          >
            <div className="container mx-auto px-4 py-3">
              <div className="flex flex-col space-y-4">
                {['Accueil', 'Excursions', 'À propos', 'Contact'].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-800 font-medium hover:text-blue-500 py-2 border-b border-gray-100 flex items-center"
                    onClick={() => setIsOpen(false)}
                  >
                    {item === 'Accueil' && <FiAnchor className="mr-2" />}
                    {item === 'Excursions' && <FiCalendar className="mr-2" />}
                    {item === 'À propos' && <FiInfo className="mr-2" />}
                    {item === 'Contact' && <FiPhoneCall className="mr-2" />}
                    {item}
                  </a>
                ))}
                <button className="btn-primary px-4 py-2 rounded-full font-medium flex items-center justify-center">
                  <FiCalendar className="mr-2" /> Réserver
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
