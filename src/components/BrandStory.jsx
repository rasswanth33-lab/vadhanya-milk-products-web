import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const BrandStory = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.4
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }
    }
  };

  return (
    <section id="origins" className="py-32 bg-milk text-wood-deep relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          ref={containerRef}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center"
        >
          {/* Images Grid */}
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-earth/20 rounded-full blur-[80px]" />
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-sun/10 rounded-full blur-[80px]" />
            
            <div className="grid grid-cols-2 gap-6 relative z-10">
              <motion.div variants={itemVariants} className="space-y-6 pt-16">
                <div className="relative overflow-hidden rounded-[2rem] card-shadow">
                  <img 
                    src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974&auto=format&fit=crop" 
                    alt="Organic Vegetables" 
                    className="w-full h-72 object-cover filter sepia-[0.1]"
                  />
                </div>
              </motion.div>
              <motion.div variants={itemVariants} className="space-y-6">
                <div className="relative overflow-hidden rounded-[2rem] card-shadow">
                  <img 
                    src="https://images.unsplash.com/photo-1605640840605-14ac1855827b?q=80&w=2069&auto=format&fit=crop" 
                    alt="Indian Farming Community" 
                    className="w-full h-64 object-cover filter sepia-[0.1]"
                  />
                </div>
                <div className="bg-cream-dark/50 backdrop-blur-sm rounded-[2rem] p-8 h-48 flex flex-col justify-center text-wood-deep border border-white/50 relative overflow-hidden">
                  <h3 className="font-serif text-5xl mb-2 text-natural">1985</h3>
                  <p className="text-sm font-light text-wood tracking-wide">Three generations honoring the earth's natural rhythms.</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Text Content */}
          <div className="max-w-xl">
            <motion.div variants={itemVariants} className="flex items-center gap-4 mb-8">
              <div className="h-[1px] w-12 bg-wood"></div>
              <span className="text-wood font-light uppercase tracking-widest text-xs">Our Heritage</span>
            </motion.div>
            
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-serif mb-8 leading-tight text-wood-deep">
              A gentle return to <br/>
              <span className="italic text-natural font-light">traditional purity.</span>
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-wood mb-6 text-lg leading-relaxed font-light">
              Vadhanya was born from a simple belief: nature provides everything we need. 
              Our ancestors understood the quiet rhythm of the earth, cultivating crops without 
              haste, honoring the soil that sustained them.
            </motion.p>
            
            <motion.p variants={itemVariants} className="text-wood mb-10 text-lg leading-relaxed font-light">
              Today, we bring that same peace to your home. Every product is ethically 
              sourced, hand-harvested, and crafted with deeply rooted family values. We don't just 
              grow food; we nurture life.
            </motion.p>
            
            <motion.div variants={itemVariants}>
              <a href="#" className="inline-flex items-center gap-3 border-b border-wood/30 pb-2 text-wood-deep hover:text-natural hover:border-natural transition-colors tracking-wide text-sm">
                Discover our methodology
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandStory;
