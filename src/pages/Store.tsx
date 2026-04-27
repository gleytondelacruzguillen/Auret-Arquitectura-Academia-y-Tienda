/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data';
import { SectionHeading } from '../components/SectionHeading';

export const Store = () => {
  return (
    <section className="py-32 md:py-48 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          title="E-Shop" 
          subtitle="Recursos técnicos descargables" 
        />
        
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
           {PRODUCTS.map((product) => (
             <motion.div 
               key={product.id}
               variants={{
                 hidden: { opacity: 0, y: 30 },
                 show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
               }}
               className="group border border-soft-border bg-paper"
             >
                <div className="aspect-square overflow-hidden bg-white border-b border-soft-border relative">
                  <img src={product.image} className="w-full h-full object-contain grayscale opacity-50 group-hover:opacity-100 group-hover:grayscale-0 transition-all" />
                </div>
                <div className="p-8">
                  <h4 className="serif text-2xl font-light italic mb-2">{product.title}</h4>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-6">{product.description}</p>
                  <div className="flex justify-between items-center pt-6 border-t border-soft-border">
                     <span className="font-mono text-lg text-ink font-semibold">{product.price}</span>
                     <button className="text-gold hover:text-ink transition-colors">
                       <ShoppingBag size={20} />
                     </button>
                  </div>
                </div>
             </motion.div>
           ))}
        </motion.div>
      </div>
    </section>
  );
};
