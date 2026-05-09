import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 150]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-cream flex items-center justify-center">
      
      {/* Background Image with Gentle Parallax */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y: y1 }}
      >
        <div className="absolute inset-0 bg-hero-sunlight z-10" />
        <img 
          src="https://images.unsplash.com/photo-1505934333218-8fe21ff8ce2e?q=80&w=2070&auto=format&fit=crop" 
          alt="Morning Farm" 
          className="w-full h-[110%] object-cover object-center opacity-80 filter sepia-[0.2]"
        />
      </motion.div>

      {/* Floating Milk Bottle Cutout */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none opacity-20">
         <motion.div 
           className="w-[300px] h-[500px] bg-white rounded-full blur-[100px]"
           animate={{ scale: [1, 1.1, 1] }}
           transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
         />
      </div>

      {/* Content */}
      <motion.div 
        className="relative z-20 text-center px-6 max-w-5xl mx-auto mt-20"
        style={{ opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-8 flex justify-center"
        >
          <span className="px-5 py-1.5 border border-wood/20 rounded-full text-wood text-xs font-medium tracking-[0.2em] uppercase bg-white/40 backdrop-blur-sm">
            Ethical & Sustainable
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-wood-deep mb-8 leading-[1.1] tracking-tight"
        >
          Pure Living, <br />
          <span className="italic text-natural font-light">Naturally</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-lg md:text-xl text-wood font-light max-w-2xl mx-auto mb-14 tracking-wide leading-relaxed"
        >
          Discover the essence of ethical farming and chemical-free living. 
          Traditional homemade quality, crafted gently for your wellness.
        </motion.p>

        <motion.button 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="group relative px-10 py-4 bg-natural text-milk rounded-full font-medium tracking-wide shadow-[0_10px_30px_rgba(59,91,70,0.2)] hover:shadow-[0_15px_40px_rgba(59,91,70,0.3)] transition-all duration-300"
        >
          <span className="relative z-10 flex items-center gap-2">
            Explore the Source
          </span>
        </motion.button>
      </motion.div>

      {/* Subtle floating leaves representation */}
      <div className="absolute inset-0 z-15 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-natural/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              x: [0, Math.random() * 30 - 15, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 8 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
