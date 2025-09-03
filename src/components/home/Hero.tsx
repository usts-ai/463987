import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiChevronRight } from 'react-icons/fi';

const Hero: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] }
    }
  };

  useEffect(() => {
    // Simulating waves animation effect on the background
    const handleMouseMove = (e: MouseEvent) => {
      const moveX = (e.clientX * 0.005);
      const moveY = (e.clientY * 0.005);
      const heroElement = document.getElementById('hero-background');
      if (heroElement) {
        heroElement.style.backgroundPosition = `${moveX}px ${moveY}px`;
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div 
      id="accueil"
      className="relative h-screen overflow-hidden flex items-center"
      style={{ minHeight: '700px' }}
    >
      {/* Fond vidéo ou image avec overlay */}
      <div 
        id="hero-background"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 transition-all duration-500"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1467377791767-c929b5dc9a23?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/60 to-blue-900/80"></div>
      </div>

      <div className="container mx-auto px-4 z-10 pt-16">
        <motion.div 
          className="max-w-2xl text-white"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span 
            className="inline-block px-4 py-1 bg-blue-500 bg-opacity-30 backdrop-blur-sm rounded-full text-sm font-medium mb-4"
            variants={itemVariants}
          >
            Découvrez la mer autrement
          </motion.span>
          
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            variants={itemVariants}
          >
            Excursions en bateau <span className="text-gradient">inoubliables</span> sur la côte d'Azur
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl opacity-90 mb-8 leading-relaxed"
            variants={itemVariants}
          >
            Embarquez pour une aventure maritime exceptionnelle et découvrez des paysages à couper le souffle, 
            des criques secrètes et la richesse de notre faune marine.
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap gap-4"
            variants={itemVariants}
          >
            <motion.button 
              className="btn-primary px-8 py-4 rounded-full font-medium flex items-center shadow-xl hover:shadow-blue-500/30"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <FiCalendar className="mr-2" /> Réserver maintenant
            </motion.button>
            
            <motion.a 
              href="#excursions"
              className="px-8 py-4 rounded-full font-medium border-2 border-white bg-transparent hover:bg-white hover:text-blue-800 transition-colors flex items-center"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              Nos excursions <FiChevronRight className="ml-2" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Vagues décoratives en bas */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" fill="#ffffff">
          <path d="M0,64L80,58.7C160,53,320,43,480,48C640,53,800,75,960,75C1120,75,1280,53,1360,42.7L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>

      {/* Scroll down indicator */}
      <motion.div 
        className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-10 text-white text-center"
        initial={{ opacity: 0, y: -10 }}
        animate={{ 
          opacity: [0.5, 1, 0.5], 
          y: [0, 10, 0] 
        }}
        transition={{ 
          repeat: Infinity,
          duration: 2
        }}
      >
        <div className="flex flex-col items-center">
          <span className="mb-2 text-sm">Découvrir</span>
          <div className="w-6 h-10 rounded-full border-2 border-white flex justify-center items-start p-1">
            <motion.div 
              className="w-1.5 h-1.5 bg-white rounded-full"
              animate={{ 
                y: [0, 15, 0] 
              }}
              transition={{ 
                repeat: Infinity,
                duration: 1.5
              }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
