import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiClock, FiUsers, FiStar, FiCalendar, FiChevronRight, FiChevronLeft } from 'react-icons/fi';
import { excursions } from '../../data/excursions';

const Excursions: React.FC = () => {
  const [selectedExcursion, setSelectedExcursion] = useState(excursions[0]);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % excursions.length);
    setSelectedExcursion(excursions[(activeIndex + 1) % excursions.length]);
  };

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + excursions.length) % excursions.length);
    setSelectedExcursion(excursions[(activeIndex - 1 + excursions.length) % excursions.length]);
  };

  const selectExcursion = (index: number) => {
    setActiveIndex(index);
    setSelectedExcursion(excursions[index]);
  };

  return (
    <section id="excursions" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Nos <span className="text-gradient">Excursions</span> en Mer
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-gray-600"
          >
            Choisissez parmi une sélection d'expériences maritimes inoubliables, 
            adaptées à tous les goûts et à tous les âges.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          {/* Excursion Cards */}
          <div className="lg:col-span-2">
            <motion.div 
              className="bg-white rounded-2xl overflow-hidden shadow-custom transition-all"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              key={selectedExcursion.id}
              layoutId={`excursion-${selectedExcursion.id}`}
            >
              <div className="relative h-64 sm:h-80 md:h-96">
                <img 
                  src={selectedExcursion.image} 
                  alt={selectedExcursion.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {selectedExcursion.price}€ / personne
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{selectedExcursion.title}</h3>
                
                <div className="flex flex-wrap gap-4 mb-4">
                  <div className="flex items-center text-gray-600">
                    <FiClock className="mr-1" /> {selectedExcursion.duration}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <FiUsers className="mr-1" /> {selectedExcursion.capacity} personnes max.
                  </div>
                  <div className="flex items-center text-amber-500">
                    <FiStar className="mr-1" /> {selectedExcursion.rating}/5
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6">{selectedExcursion.description}</p>
                
                <div className="mb-6">
                  <h4 className="font-semibold mb-2 text-gray-800">Inclus dans l'excursion :</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                    {selectedExcursion.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-blue-500 mr-2">✓</span> {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold mb-2 text-gray-800">Horaires de départ :</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedExcursion.departureTime.map((time, index) => (
                      <span 
                        key={index}
                        className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm"
                      >
                        {time}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex space-x-4">
                  <motion.button 
                    className="btn-primary px-6 py-3 rounded-lg font-medium flex items-center flex-1 justify-center"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <FiCalendar className="mr-2" /> Réserver
                  </motion.button>
                  
                  <motion.button 
                    className="px-4 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    En savoir plus
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Navigation buttons for mobile */}
            <div className="flex justify-center mt-6 lg:hidden">
              <motion.button
                onClick={handlePrev}
                className="mx-2 bg-white p-3 rounded-full shadow-md"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiChevronLeft />
              </motion.button>
              
              <div className="flex space-x-2 items-center">
                {excursions.map((_, index) => (
                  <button 
                    key={index}
                    onClick={() => selectExcursion(index)}
                    className={`w-2.5 h-2.5 rounded-full ${index === activeIndex ? 'bg-blue-500' : 'bg-gray-300'}`}
                  ></button>
                ))}
              </div>
              
              <motion.button
                onClick={handleNext}
                className="mx-2 bg-white p-3 rounded-full shadow-md"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiChevronRight />
              </motion.button>
            </div>
          </div>
          
          {/* Side Menu for Desktop */}
          <div className="hidden lg:block">
            <div className="bg-white rounded-2xl shadow-custom overflow-hidden">
              <h3 className="py-4 px-6 bg-blue-600 text-white font-semibold">
                Toutes nos excursions
              </h3>
              <div className="divide-y">
                {excursions.map((excursion, index) => (
                  <motion.div 
                    key={excursion.id}
                    onClick={() => selectExcursion(index)}
                    className={`p-4 cursor-pointer transition-colors flex items-center ${
                      activeIndex === index ? 'bg-blue-50' : 'hover:bg-gray-50'
                    }`}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div 
                      className="w-16 h-16 rounded-lg mr-4 bg-center bg-cover flex-shrink-0"
                      style={{ backgroundImage: `url(${excursion.image})` }}
                    ></div>
                    <div>
                      <h4 className={`font-medium ${activeIndex === index ? 'text-blue-600' : 'text-gray-800'}`}>
                        {excursion.title}
                      </h4>
                      <div className="text-sm text-gray-600 flex items-center mt-1">
                        <FiClock className="mr-1 text-xs" /> {excursion.duration}
                        <span className="mx-2">•</span>
                        <span className="text-blue-600 font-medium">{excursion.price}€</span>
                      </div>
                    </div>
                    {activeIndex === index && (
                      <div className="ml-auto">
                        <div className="w-2 h-10 bg-blue-600 rounded-l-full"></div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
              <div className="p-4">
                <button className="w-full py-3 border border-blue-500 text-blue-500 rounded-lg font-medium hover:bg-blue-50 transition-colors flex items-center justify-center">
                  Voir toutes les options <FiChevronRight className="ml-1" />
                </button>
              </div>
            </div>
            
            {/* Besoin d'aide box */}
            <motion.div 
              className="mt-6 bg-blue-600 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-6 text-white shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="font-bold text-xl mb-3">Besoin d'aide ?</h3>
              <p className="mb-4 opacity-90">
                Nos conseillers sont à votre disposition pour vous aider à choisir l'excursion parfaite.
              </p>
              <button className="w-full py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                Nous contacter
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Excursions;
