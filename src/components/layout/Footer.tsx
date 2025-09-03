import React from 'react';
import { motion } from 'framer-motion';
import { FiAnchor, FiMail, FiMapPin, FiPhone, FiFacebook, FiInstagram, FiTwitter } from 'react-icons/fi';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Colonne 1 - À propos */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-4">
              <FiAnchor className="text-3xl mr-2 text-blue-400" />
              <h3 className="text-xl font-bold">Nautic Explorer</h3>
            </div>
            <p className="text-gray-400 mb-4">
              Découvrez la beauté des côtes françaises avec nos excursions en bateau. 
              Une expérience inoubliable vous attend sur les flots.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FiInstagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FiTwitter size={20} />
              </a>
            </div>
          </motion.div>

          {/* Colonne 2 - Liens utiles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-4">Liens utiles</h3>
            <ul className="space-y-2">
              {['Accueil', 'Nos excursions', 'Réservations', 'Conditions générales', 'FAQ'].map((item) => (
                <li key={item}>
                  <a 
                    href="#" 
                    className="text-gray-400 hover:text-white transition-colors flex items-center"
                  >
                    <span className="mr-1">›</span> {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Colonne 3 - Horaires */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-4">Horaires d'ouverture</h3>
            <ul className="space-y-2">
              <li className="flex justify-between text-gray-400">
                <span>Lundi - Vendredi:</span>
                <span>9h00 - 19h00</span>
              </li>
              <li className="flex justify-between text-gray-400">
                <span>Samedi:</span>
                <span>8h00 - 20h00</span>
              </li>
              <li className="flex justify-between text-gray-400">
                <span>Dimanche:</span>
                <span>10h00 - 18h00</span>
              </li>
            </ul>
            <div className="mt-4 p-3 bg-blue-900 bg-opacity-50 rounded-lg">
              <p className="text-sm">
                <span className="font-bold text-blue-300">Note:</span> Les horaires des excursions peuvent varier selon les conditions météorologiques.
              </p>
            </div>
          </motion.div>

          {/* Colonne 4 - Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FiMapPin className="text-blue-400 mt-1 mr-3" />
                <span className="text-gray-400">Port de Plaisance, Quai des Bateaux, 83000 Toulon</span>
              </li>
              <li className="flex items-center">
                <FiPhone className="text-blue-400 mr-3" />
                <a href="tel:+33494123456" className="text-gray-400 hover:text-white transition-colors">
                  04 94 12 34 56
                </a>
              </li>
              <li className="flex items-center">
                <FiMail className="text-blue-400 mr-3" />
                <a href="mailto:contact@nautic-explorer.fr" className="text-gray-400 hover:text-white transition-colors">
                  contact@nautic-explorer.fr
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Séparateur */}
        <hr className="border-gray-800 my-8" />
        
        {/* Copyright */}
        <div className="text-center text-gray-500 text-sm">
          <p>© {currentYear} Nautic Explorer. Tous droits réservés.</p>
          <div className="mt-2 flex justify-center space-x-4">
            <a href="#" className="hover:text-gray-300 transition-colors">Mentions légales</a>
            <span>|</span>
            <a href="#" className="hover:text-gray-300 transition-colors">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
