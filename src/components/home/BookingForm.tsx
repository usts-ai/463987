import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiCalendar, FiClock, FiChevronDown, FiCheck } from 'react-icons/fi';
import { excursions } from '../../data/excursions';

const BookingForm: React.FC = () => {
  const [selectedExcursion, setSelectedExcursion] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [participants, setParticipants] = useState(1);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const availableDates = [
    "2025-09-05", "2025-09-06", "2025-09-07", 
    "2025-09-10", "2025-09-12", "2025-09-14"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation de soumission de formulaire
    setTimeout(() => {
      setFormSubmitted(true);
      
      setTimeout(() => {
        setFormSubmitted(false);
        setSelectedExcursion('');
        setSelectedDate('');
        setSelectedTime('');
        setParticipants(1);
      }, 3000);
    }, 1000);
  };

  const toggleDropdown = (dropdown: string) => {
    if (dropdownOpen === dropdown) {
      setDropdownOpen(null);
    } else {
      setDropdownOpen(dropdown);
    }
  };

  return (
    <section id="réserver" className="py-20 bg-white relative">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div 
          className="absolute top-20 left-10 w-64 h-64 rounded-full bg-blue-500 opacity-5"
          style={{ filter: 'blur(80px)' }}
        ></div>
        <div 
          className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-cyan-400 opacity-5"
          style={{ filter: 'blur(80px)' }}
        ></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            <span className="text-gradient">Réservez</span> votre excursion
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-gray-600"
          >
            En quelques clics, réservez l'excursion de vos rêves et préparez-vous à vivre une aventure maritime inoubliable.
          </motion.p>
        </div>

        <motion.div 
          className="max-w-4xl mx-auto bg-white rounded-2xl shadow-custom overflow-hidden relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {formSubmitted && (
            <div className="absolute inset-0 bg-white bg-opacity-95 z-20 flex flex-col items-center justify-center">
              <div className="rounded-full bg-green-100 p-4 mb-4">
                <FiCheck className="text-green-500 text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Réservation reçue !</h3>
              <p className="text-gray-600">Un email de confirmation vous a été envoyé.</p>
            </div>
          )}

          <div className="p-6 md:p-8 border-b border-gray-100">
            <h3 className="text-xl font-semibold mb-6">Réservation rapide</h3>
            
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Sélection d'excursion */}
                <div className="relative">
                  <label className="block text-gray-700 mb-2 font-medium">Type d'excursion</label>
                  <div 
                    className="w-full border border-gray-300 rounded-lg py-3 px-4 text-gray-700 cursor-pointer flex justify-between items-center"
                    onClick={() => toggleDropdown('excursion')}
                  >
                    <div className="flex items-center">
                      <FiClock className="text-gray-400 mr-2" />
                      <span>{selectedExcursion || "Choisir une excursion"}</span>
                    </div>
                    <FiChevronDown className={`transition-transform ${dropdownOpen === 'excursion' ? 'rotate-180' : ''}`} />
                  </div>
                  
                  {dropdownOpen === 'excursion' && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
                    >
                      {excursions.map((excursion) => (
                        <div 
                          key={excursion.id}
                          className="p-3 hover:bg-gray-50 cursor-pointer flex items-center border-b border-gray-100"
                          onClick={() => {
                            setSelectedExcursion(excursion.title);
                            setDropdownOpen(null);
                          }}
                        >
                          <div 
                            className="w-10 h-10 rounded overflow-hidden mr-3"
                            style={{ 
                              backgroundImage: `url(${excursion.image})`,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center'
                            }}
                          ></div>
                          <div>
                            <div className="font-medium">{excursion.title}</div>
                            <div className="text-sm text-gray-500">{excursion.duration} • {excursion.price}€</div>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </div>
                
                {/* Sélection de date */}
                <div className="relative">
                  <label className="block text-gray-700 mb-2 font-medium">Date</label>
                  <div 
                    className="w-full border border-gray-300 rounded-lg py-3 px-4 text-gray-700 cursor-pointer flex justify-between items-center"
                    onClick={() => toggleDropdown('date')}
                  >
                    <div className="flex items-center">
                      <FiCalendar className="text-gray-400 mr-2" />
                      <span>{selectedDate ? new Date(selectedDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : "Sélectionner une date"}</span>
                    </div>
                    <FiChevronDown className={`transition-transform ${dropdownOpen === 'date' ? 'rotate-180' : ''}`} />
                  </div>
                  
                  {dropdownOpen === 'date' && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
                    >
                      <div className="p-3 grid grid-cols-2 gap-2">
                        {availableDates.map((date) => (
                          <div 
                            key={date}
                            className={`p-2 text-center rounded-md cursor-pointer ${
                              selectedDate === date ? 'bg-blue-500 text-white' : 'hover:bg-gray-50'
                            }`}
                            onClick={() => {
                              setSelectedDate(date);
                              setDropdownOpen(null);
                            }}
                          >
                            {new Date(date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
                
                {/* Sélection de l'heure */}
                <div className="relative">
                  <label className="block text-gray-700 mb-2 font-medium">Heure</label>
                  <div 
                    className="w-full border border-gray-300 rounded-lg py-3 px-4 text-gray-700 cursor-pointer flex justify-between items-center"
                    onClick={() => toggleDropdown('time')}
                  >
                    <div className="flex items-center">
                      <FiClock className="text-gray-400 mr-2" />
                      <span>{selectedTime || "Choisir une heure"}</span>
                    </div>
                    <FiChevronDown className={`transition-transform ${dropdownOpen === 'time' ? 'rotate-180' : ''}`} />
                  </div>
                  
                  {dropdownOpen === 'time' && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg"
                    >
                      <div className="p-3 grid grid-cols-3 gap-2">
                        {["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"].map((time) => (
                          <div 
                            key={time}
                            className={`p-2 text-center rounded-md cursor-pointer ${
                              selectedTime === time ? 'bg-blue-500 text-white' : 'hover:bg-gray-50'
                            }`}
                            onClick={() => {
                              setSelectedTime(time);
                              setDropdownOpen(null);
                            }}
                          >
                            {time}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
                
                {/* Nombre de participants */}
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Participants</label>
                  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                    <button
                      type="button"
                      className="px-4 py-3 bg-gray-100 hover:bg-gray-200 transition-colors text-gray-700"
                      onClick={() => setParticipants(Math.max(1, participants - 1))}
                    >
                      -
                    </button>
                    <div className="flex-1 text-center py-3 flex items-center justify-center">
                      <FiUsers className="text-gray-400 mr-2" />
                      <span>{participants} {participants > 1 ? 'personnes' : 'personne'}</span>
                    </div>
                    <button
                      type="button"
                      className="px-4 py-3 bg-gray-100 hover:bg-gray-200 transition-colors text-gray-700"
                      onClick={() => setParticipants(Math.min(20, participants + 1))}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <motion.button
                type="submit"
                className="w-full btn-primary py-4 rounded-lg font-medium text-white flex items-center justify-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={!selectedExcursion || !selectedDate || !selectedTime}
              >
                Réserver maintenant
              </motion.button>
            </form>
          </div>
          
          <div className="bg-gray-50 p-6 md:p-8">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <FiInfo />
              </div>
              <h4 className="text-lg font-medium ml-3">Informations importantes</h4>
            </div>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                Arrivée recommandée 30 minutes avant le départ
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                Annulation gratuite jusqu'à 48h avant le départ
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                Prévoir: crème solaire, lunettes, chapeau et vêtements adaptés
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BookingForm;
