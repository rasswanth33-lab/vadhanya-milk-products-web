import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Lifestyle = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  return (
    <section id="lifestyle" ref={containerRef} className="py-40 bg-milk text-wood-deep relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block mb-6 px-5 py-1.5 rounded-full border border-natural/20 bg-natural/5 text-natural font-medium tracking-wide text-xs"
          >
            The Ecosystem
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-4xl md:text-6xl font-serif mb-6 font-normal tracking-tight text-wood-deep"
          >
            Harmony with <span className="italic text-natural">Nature.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-wood max-w-2xl mx-auto font-light text-lg tracking-wide leading-relaxed"
          >
            Embrace a lifestyle that gently aligns with the earth. Our organic philosophy brings quiet wellness to your home while preserving the soil for future generations.
          </motion.p>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
          <motion.div 
            style={{ y: y1 }}
            className="w-full md:w-1/3 space-y-10"
          >
            <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] card-shadow">
              <img 
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974&auto=format&fit=crop" 
                alt="Organic Harvest" 
                className="w-full h-full object-cover filter sepia-[0.1]"
              />
            </div>
            <div className="p-8 bg-cream rounded-[2rem] border border-earth/20">
              <h4 className="font-serif text-2xl text-natural mb-3 font-medium">Sustainable Rhythms</h4>
              <p className="text-wood font-light leading-relaxed text-sm">
                We believe in practices that leave no trace behind, working with the seasons rather than against them.
              </p>
            </div>
          </motion.div>

          <motion.div 
            style={{ scale }}
            className="w-full md:w-1/3 z-20"
          >
            <div className="relative rounded-t-[10rem] rounded-b-full overflow-hidden aspect-[3/4] border-8 border-milk card-shadow-hover">
              <img 
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop" 
                alt="Organic Core" 
                className="w-full h-full object-cover filter sepia-[0.05]"
              />
              <div className="absolute inset-0 bg-natural/10 mix-blend-multiply z-10" />
            </div>
          </motion.div>

          <motion.div 
            style={{ y: y2 }}
            className="w-full md:w-1/3 space-y-10"
          >
            <div className="p-8 bg-cream rounded-[2rem] border border-earth/20">
              <h4 className="font-serif text-2xl text-natural mb-3 font-medium">Quiet Wellness</h4>
              <p className="text-wood font-light leading-relaxed text-sm">
                Nourish your family with pure, untampered ingredients that heal gently from within.
              </p>
            </div>
            <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] card-shadow">
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070&auto=format&fit=crop" 
                alt="Cooking Cinematic" 
                className="w-full h-full object-cover filter sepia-[0.1]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Lifestyle;
