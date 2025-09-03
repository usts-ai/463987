import React from 'react';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';
import { testimonials } from '../../data/excursions';

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Ce que nos <span className="text-gradient">clients</span> disent
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-gray-600"
          >
            Découvrez les expériences vécues par nos clients lors de leurs excursions en mer avec nous.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="bg-gray-50 rounded-2xl p-6 shadow-custom"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-4">
                <div className="w-14 h-14 rounded-full overflow-hidden mr-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">{testimonial.name}</h4>
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <FiStar 
                        key={i} 
                        className={i < testimonial.rating ? "fill-current" : ""}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -top-4 -left-2 text-blue-300 opacity-30 text-6xl font-serif">"</div>
                <p className="text-gray-700 relative z-10 italic">
                  {testimonial.comment}
                </p>
                <div className="absolute -bottom-10 -right-2 text-blue-300 opacity-30 text-6xl font-serif">"</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Card */}
        <motion.div 
          className="mt-16 bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl p-8 md:p-10 text-white text-center shadow-xl max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Prêt à embarquer pour l'aventure ?</h3>
          <p className="opacity-90 mb-8 max-w-xl mx-auto">
            Rejoignez nos clients satisfaits et réservez dès maintenant votre excursion en mer pour des souvenirs inoubliables.
          </p>
          <motion.button 
            className="px-8 py-4 bg-white text-blue-600 rounded-full font-semibold shadow-lg hover:shadow-blue-700/30 transition-all"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            Réserver une excursion
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
