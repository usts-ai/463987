import React from 'react';
import { motion } from 'framer-motion';
import { FiClock, FiCheck, FiShield, FiUsers, FiCalendar, FiDollarSign } from 'react-icons/fi';

interface FeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

const Feature: React.FC<FeatureProps> = ({ icon, title, description, delay }) => (
  <motion.div
    className="bg-white rounded-xl shadow-custom p-6 flex items-start"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
  >
    <div className="bg-blue-500 bg-opacity-10 p-3 rounded-lg text-blue-600 mr-4">
      {icon}
    </div>
    <div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  </motion.div>
);

const Features: React.FC = () => {
  const features = [
    {
      icon: <FiClock size={24} />,
      title: "Disponibilité en temps réel",
      description: "Consultez les créneaux disponibles et réservez instantanément sans attendre de confirmation."
    },
    {
      icon: <FiCheck size={24} />,
      title: "Réservation simple",
      description: "Processus de réservation en 3 étapes facile et rapide, confirmation immédiate par email."
    },
    {
      icon: <FiShield size={24} />,
      title: "Paiement sécurisé",
      description: "Transactions protégées par Stripe, garantie de remboursement en cas d'annulation météo."
    },
    {
      icon: <FiUsers size={24} />,
      title: "Excursions personnalisées",
      description: "Possibilité de privatiser le bateau ou de créer votre excursion sur mesure selon vos envies."
    },
    {
      icon: <FiCalendar size={24} />,
      title: "Flexibilité maximale",
      description: "Modification ou annulation gratuite jusqu'à 48h avant le départ de votre excursion."
    },
    {
      icon: <FiDollarSign size={24} />,
      title: "Prix transparents",
      description: "Pas de frais cachés, tout est inclus dans le prix affiché lors de votre réservation."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Pourquoi <span className="text-gradient">nous choisir</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-gray-600"
          >
            Nous vous proposons une expérience de réservation simple et une aventure maritime exceptionnelle.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Feature
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={0.1 * index}
            />
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { value: "15,000+", label: "Clients satisfaits" },
            { value: "500+", label: "Excursions réalisées" },
            { value: "4.9/5", label: "Note moyenne client" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + (0.1 * index) }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-bold mb-2 text-blue-600">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
