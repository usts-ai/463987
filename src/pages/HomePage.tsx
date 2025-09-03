import React, { useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/home/Hero';
import Excursions from '../components/home/Excursions';
import Features from '../components/home/Features';
import Testimonials from '../components/home/Testimonials';
import BookingForm from '../components/home/BookingForm';

const HomePage: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Fonction pour gérer l'effet de parallaxe
    const handleScroll = () => {
      const parallaxElements = document.querySelectorAll('.parallax');
      parallaxElements.forEach(element => {
        const scrollPosition = window.pageYOffset;
        const speed = element.getAttribute('data-speed') || '0.5';
        const yPos = -(scrollPosition * Number(speed));
        element.setAttribute('style', `transform: translate3d(0px, ${yPos}px, 0px)`);
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Barre de progression de défilement */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-blue-500 origin-left z-50" 
        style={{ scaleX }} 
      />
      
      <Header />
      
      <main>
        <Hero />

        <section id="à-propos" className="py-20 bg-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div 
              className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-blue-500 opacity-5 parallax"
              data-speed="0.3"
              style={{ filter: 'blur(60px)' }}
            ></div>
            <div 
              className="absolute bottom-40 -left-20 w-80 h-80 rounded-full bg-cyan-400 opacity-5 parallax"
              data-speed="0.2"
              style={{ filter: 'blur(70px)' }}
            ></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
              >
                <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-4">À propos de nous</span>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Naviguez avec <span className="text-gradient">les experts</span> de la mer</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Depuis plus de 15 ans, Nautic Explorer vous fait découvrir les plus beaux recoins de la côte méditerranéenne. 
                  Notre équipe de marins passionnés vous guide pour des excursions sécurisées et inoubliables.
                </p>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Des bateaux modernes et confortables, des itinéraires soigneusement élaborés, et une attention particulière 
                  à l'environnement marin font de chaque sortie une aventure exceptionnelle.
                </p>
                
                <div className="flex flex-wrap gap-6">
                  <div>
                    <div className="text-3xl font-bold text-blue-600">15+</div>
                    <div className="text-gray-600">Années d'expérience</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-blue-600">12</div>
                    <div className="text-gray-600">Bateaux modernes</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-blue-600">25</div>
                    <div className="text-gray-600">Professionnels qualifiés</div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                className="relative"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="bg-white p-3 shadow-custom rounded-2xl">
                  <div className="aspect-w-4 aspect-h-3 rounded-xl overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1586016413664-864c0dd76f53?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200" 
                      alt="Notre équipe en action" 
                      className="object-cover w-full h-full"
                    />
                  </div>
                </div>
                
                <div className="absolute -bottom-10 -right-10 w-2/3 rounded-xl overflow-hidden shadow-custom border-4 border-white">
                  <div className="aspect-w-3 aspect-h-2">
                    <img 
                      src="https://images.unsplash.com/photo-1606046604972-77cc76aee944?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=800" 
                      alt="Notre flotte de bateaux" 
                      className="object-cover w-full h-full"
                    />
                  </div>
                </div>
                
                <div className="absolute -top-10 -left-10 bg-white rounded-full p-4 shadow-xl">
                  <img 
                    src="https://images.unsplash.com/photo-1562059390-a761a084768e?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=200" 
                    alt="Expérience maritime" 
                    className="w-20 h-20 rounded-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <Excursions />
        <Features />
        <Testimonials />
        <BookingForm />

        <section id="contact" className="py-20 bg-gradient-to-b from-white to-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-4"
              >
                Nous <span className="text-gradient">contacter</span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="text-gray-600"
              >
                Une question, un besoin spécifique ? Notre équipe est à votre écoute pour vous accompagner dans votre projet d'excursion.
              </motion.p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-custom p-6"
              >
                <div className="mb-4">
                  <iframe 
                    title="Carte" 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d46522.29340991578!2d5.91025695!3d43.12402445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12c91b0a1a7d1e83%3A0x4c7b84f54125f10!2sToulon!5e0!3m2!1sfr!2sfr!4v1652795698541!5m2!1sfr!2sfr" 
                    className="w-full h-64 rounded-lg"
                    style={{ border: 0 }}
                    loading="lazy"
                  ></iframe>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Adresse</h3>
                    <p className="text-gray-600">Port de Plaisance, Quai des Bateaux, 83000 Toulon</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Téléphone</h3>
                    <p className="text-gray-600">04 94 12 34 56</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Email</h3>
                    <p className="text-blue-600 hover:text-blue-800 transition-colors">contact@nautic-explorer.fr</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Horaires d'ouverture</h3>
                    <p className="text-gray-600">Lundi - Dimanche: 8h00 - 19h00</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-custom p-6"
              >
                <h3 className="font-bold text-xl mb-6">Envoyez-nous un message</h3>
                
                <form>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">Nom</label>
                      <input 
                        type="text" 
                        className="w-full border border-gray-300 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Votre nom"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">Email</label>
                      <input 
                        type="email" 
                        className="w-full border border-gray-300 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Votre email"
                      />
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <label className="block text-gray-700 mb-2 font-medium">Sujet</label>
                    <select className="w-full border border-gray-300 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors">
                      <option value="">Sélectionnez un sujet</option>
                      <option value="reservation">Réservation d'excursion</option>
                      <option value="information">Demande d'information</option>
                      <option value="custom">Excursion personnalisée</option>
                      <option value="other">Autre</option>
                    </select>
                  </div>
                  
                  <div className="mb-6">
                    <label className="block text-gray-700 mb-2 font-medium">Message</label>
                    <textarea 
                      className="w-full border border-gray-300 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors h-32"
                      placeholder="Votre message"
                    ></textarea>
                  </div>
                  
                  <motion.button
                    type="submit"
                    className="btn-primary px-8 py-3 rounded-lg font-medium"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Envoyer le message
                  </motion.button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default HomePage;
