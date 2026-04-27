/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { PROJECTS } from '../data';
import { SectionHeading } from '../components/SectionHeading';

export const Architecture = () => {
  return (
    <section className="py-32 md:py-48 bg-paper">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          title="Auret Arquitectura" 
          subtitle="Estudio de diseño contemporáneo" 
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-40">
           <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
           >
              <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-6 block">Sobre la Dirección</span>
              <h3 className="serif text-4xl md:text-6xl mb-8 leading-tight font-light italic text-ink">Bajo la visión de Alendy Ureña.</h3>
              <div className="space-y-8 text-gray-500 font-light leading-relaxed text-lg max-w-lg">
                <p>
                  Auret Arquitectura es el resultado de la búsqueda personal de la Arq. Alendy Ureña por un diseño que sea tan técnico como poético.
                </p>
                <p>
                  Como fundadora y arquitecta principal, supervisa cada etapa del proceso creativo, asegurando que la pureza minimalista se mantenga intacta desde el primer boceto hasta la entrega del proyecto.
                </p>
              </div>
           </motion.div>

           <div className="relative h-[600px] border border-soft-border p-4 bg-white">
              <img 
                src="https://picsum.photos/seed/abtarch/800/1000" 
                className="w-full h-full object-cover grayscale opacity-90" 
              />
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-concrete border border-soft-border flex items-center justify-center p-8 text-center uppercase tracking-widest text-[9px] font-bold leading-relaxed">
                 Diseño <br/> Basado en <br/> Contexto
              </div>
           </div>
        </div>

        {/* PORTFOLIO */}
        <div className="mb-40">
          <SectionHeading title="Proyectos" subtitle="Selección de obras" />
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
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
             {PROJECTS.map((p) => (
               <Link key={p.id} to={`/proyecto/${p.id}`} className="block">
                 <motion.div 
                   variants={{
                     hidden: { opacity: 0, y: 30 },
                     show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                   }}
                   whileHover="hover"
                   className="group relative overflow-hidden aspect-[3/4] border border-soft-border bg-ink cursor-pointer"
                 >
                    <motion.img 
                      src={p.image} 
                      variants={{
                        hover: { scale: 1.1, filter: "grayscale(0%)", opacity: 0.7 }
                      }}
                      transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
                      className="w-full h-full object-cover grayscale opacity-100" 
                    />
                    
                    {/* Subtle info reveal */}
                    <motion.div 
                      variants={{
                        hover: { y: 0, opacity: 1 }
                      }}
                      initial={{ y: "100%", opacity: 0 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-0 bottom-0 p-8 pt-12 bg-gradient-to-t from-white via-white to-white/0 md:via-white/95"
                    >
                       <motion.span 
                         variants={{
                           hover: { opacity: 1, x: 0 }
                         }}
                         initial={{ opacity: 0, x: -10 }}
                         transition={{ delay: 0.1 }}
                         className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-2 block"
                       >
                         {p.category}
                       </motion.span>
                       <motion.h5 
                         variants={{
                           hover: { opacity: 1, y: 0 }
                         }}
                         initial={{ opacity: 0, y: 10 }}
                         transition={{ delay: 0.2 }}
                         className="serif text-2xl font-light italic text-ink"
                       >
                         {p.title}
                       </motion.h5>
                       
                       <div className="mt-6 flex items-center gap-2 text-[9px] uppercase tracking-widest font-bold text-gray-400 group-hover:text-gold transition-colors">
                          Ver detalles <ChevronRight size={12} />
                       </div>
                    </motion.div>
                 </motion.div>
               </Link>
             ))}
          </motion.div>
        </div>

        <div className="text-center">
           <button className="border border-ink py-6 px-16 text-xs font-bold uppercase tracking-[0.3em] hover:bg-ink hover:text-white transition-all">
              Iniciar consulta de proyecto
           </button>
        </div>
      </div>
    </section>
  );
};
