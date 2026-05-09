import React from 'react';
import { motion } from 'framer-motion';

const products = [
  {
    id: 1,
    name: 'A2 Gir Cow Milk',
    tag: 'Fresh Daily',
    price: '₹120',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Wild Forest Honey',
    tag: 'Raw Extract',
    price: '₹850',
    image: 'https://images.unsplash.com/photo-1587049352847-4d4b126a51ce?q=80&w=2080&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Premium Ghee',
    tag: 'Cultured',
    price: '₹1,200',
    image: 'https://images.unsplash.com/photo-1628183185361-b95ff8110b42?q=80&w=2000&auto=format&fit=crop',
  }
];

const ProductCard = ({ product, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1.2, delay: index * 0.2, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -8 }}
      className="group relative rounded-[2rem] overflow-hidden cursor-pointer bg-white card-shadow transition-all duration-500 hover:card-shadow-hover border border-earth/20"
    >
      <div className="h-[350px] relative overflow-hidden bg-cream">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover filter sepia-[0.05] transform transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute top-6 right-6 z-20">
          <span className="bg-white/80 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-wide text-wood-deep shadow-sm">
            {product.tag}
          </span>
        </div>
      </div>
      
      <div className="p-8 relative z-20 bg-white">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h4 className="font-serif text-2xl text-wood-deep mb-1">{product.name}</h4>
          </div>
          <span className="text-xl font-light text-natural">{product.price}</span>
        </div>
        
        <button className="w-full py-3 rounded-xl text-sm font-medium tracking-wide text-wood-deep relative overflow-hidden group/btn bg-cream hover:bg-natural hover:text-white transition-colors duration-300">
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

const ProductShowcase = () => {
  return (
    <section id="shop" className="py-32 bg-cream relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h2 className="text-4xl md:text-6xl font-serif text-wood-deep mb-4 leading-tight">
              Curated <br/>
              <span className="italic text-natural font-light">Harvest</span>
            </h2>
            <p className="text-wood max-w-md text-lg font-light tracking-wide">
              Experience the unmatched quality of nature's finest offerings, harvested gently and delivered with purity.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="mt-8 md:mt-0"
          >
            <a href="#" className="flex items-center gap-2 text-wood hover:text-natural font-medium tracking-wide text-sm transition-colors border-b border-transparent hover:border-natural pb-1">
              View all products
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
