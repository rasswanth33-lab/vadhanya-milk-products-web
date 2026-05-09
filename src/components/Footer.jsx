import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Facebook, Twitter, Leaf } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-natural-dark text-cream pt-24 pb-12 relative overflow-hidden">
      
      {/* Soft background texture/gradient */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-natural/30 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-20 border-b border-cream/10 pb-16">
          
          <div className="lg:col-span-5 space-y-8">
            <a href="#" className="flex items-center gap-3 group">
              <Leaf className="w-6 h-6 text-sun-light group-hover:text-cream transition-colors" strokeWidth={1.5} />
              <span className="font-serif text-3xl tracking-wide text-cream group-hover:text-sun-light transition-colors">
                Vadhanya
              </span>
            </a>
            <p className="text-cream/70 font-light max-w-sm leading-relaxed">
              Cultivating peace, sustaining the earth, and delivering the pure essence of traditional Indian wellness to your home.
            </p>
            <div className="flex gap-4 pt-2">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -3, backgroundColor: 'rgba(253, 230, 138, 0.1)' }}
                  className="w-10 h-10 rounded-full bg-cream/5 flex items-center justify-center text-cream transition-colors hover:text-sun-light"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-8">
            <h4 className="font-serif text-lg text-sun-light mb-6">Discover</h4>
            <ul className="space-y-4">
              {['Our Roots', 'Organic Shop', 'Farming Practices', 'Sustainability'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-cream/70 hover:text-cream transition-colors font-light text-sm tracking-wide">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg text-sun-light mb-6">Connect</h4>
            <ul className="space-y-4 text-cream/70 font-light text-sm tracking-wide">
              <li>Peaceful Valley Farm, <br/> Maharashtra, India 400001</li>
              <li>
                <a href="mailto:namaste@vadhanya.in" className="hover:text-cream transition-colors">
                  namaste@vadhanya.in
                </a>
              </li>
              <li>+91 98765 43210</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-cream/50 text-sm font-light">
            &copy; {new Date().getFullYear()} Vadhanya Naturals. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-cream/50 hover:text-cream text-sm font-light transition-colors">Privacy Policy</a>
            <a href="#" className="text-cream/50 hover:text-cream text-sm font-light transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
