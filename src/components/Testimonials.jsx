import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Mother of two",
    content: "The gentleness of their A2 Ghee reminds me of my grandmother's kitchen. It brings such a peaceful, authentic flavor to our daily meals.",
    rating: 5,
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Yoga Instructor",
    content: "Finding genuinely pure products is a blessing. Vadhanya's Wild Forest Honey has become a calming ritual in my morning routine.",
    rating: 5,
  },
  {
    id: 3,
    name: "Anjali Desai",
    role: "Holistic Nutritionist",
    content: "I trust Vadhanya completely. Their respect for the earth and refusal to use harsh chemicals aligns perfectly with natural healing.",
    rating: 5,
  },
  {
    id: 4,
    name: "Karan Gupta",
    role: "Home Chef",
    content: "The spices possess an incredible, earthy aroma. It feels like cooking with ingredients straight from a sunlit garden.",
    rating: 5,
  }
];

const Testimonials = () => {
  return (
    <section id="reviews" className="py-32 bg-cream-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4"
          >
            <div className="flex items-center justify-center gap-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-sun text-sun" />
              ))}
            </div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-4xl md:text-5xl font-serif text-wood-deep mb-4 font-normal tracking-tight"
          >
            Voices of <span className="italic text-natural">Comfort.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-wood font-light max-w-lg"
          >
            Hear from our community who have embraced the quiet purity of Vadhanya.
          </motion.p>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full overflow-hidden flex -mx-6 md:-mx-12 px-6 md:px-12 hide-scrollbar">
          {/* Fading Edges */}
          <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-cream-dark to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-cream-dark to-transparent z-20 pointer-events-none" />
          
          <motion.div 
            animate={{ x: [0, -1200] }}
            transition={{ 
              repeat: Infinity, 
              ease: "linear", 
              duration: 35 
            }}
            className="flex gap-8 cursor-grab active:cursor-grabbing py-8"
          >
            {[...testimonials, ...testimonials, ...testimonials].map((testimonial, index) => (
              <div 
                key={`${testimonial.id}-${index}`}
                className="w-[350px] md:w-[400px] flex-shrink-0"
              >
                <div className="h-full bg-milk border border-earth/20 p-10 rounded-[2rem] flex flex-col justify-between card-shadow transition-shadow hover:card-shadow-hover">
                  <div>
                    <p className="text-wood-deep font-light mb-8 leading-relaxed text-lg tracking-wide italic">
                      "{testimonial.content}"
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full bg-cream flex items-center justify-center font-serif text-natural text-xl`}>
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-medium text-wood-deep tracking-wide">{testimonial.name}</h4>
                      <p className="text-xs font-light tracking-wide text-wood">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
