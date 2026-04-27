/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, ExternalLink } from 'lucide-react';
import { COURSES } from '../data';
import { SectionHeading } from '../components/SectionHeading';

export const Academy = () => {
  return (
    <section className="py-32 md:py-48 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          title="Academia Online" 
          subtitle="Formación técnica de alto rendimiento" 
        />
        
        <div className="mb-16 p-8 border border-gold/20 bg-gold/5 flex flex-col md:flex-row items-center gap-8">
           <div className="w-24 h-24 bg-concrete grayscale overflow-hidden border border-soft-border shrink-0">
              <img 
                src="/src/alendy-diploma.jpg" 
                alt="Arq. Alendy Ureña Diploma" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-transform hover:scale-110 duration-700"
              />
           </div>
           <div>
              <span className="text-gold uppercase tracking-widest text-[9px] font-bold mb-2 block">Instructor Principal</span>
              <h3 className="serif text-2xl mb-2 italic">Arq. Alendy Ureña</h3>
              <p className="text-gray-500 font-light text-sm max-w-2xl">
                Arquitecta con amplia experiencia en desarrollo de proyectos y visualización avanzada. Alendy lidera personalmente la formación en la academia, compartiendo los flujos de trabajo reales que utiliza en su estudio.
              </p>
           </div>
        </div>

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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
        >
          {COURSES.map((course) => (
            <motion.div 
              key={course.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
              }}
              className="group card-hover flex flex-col h-full bg-paper border border-soft-border"
            >
              <div className="relative aspect-video overflow-hidden border-b border-soft-border">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
                <div className="absolute top-4 left-4 bg-ink text-white px-2 py-1 text-[8px] uppercase font-bold tracking-widest">
                  {course.level}
                </div>
              </div>
              
              <div className="p-10 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="serif text-3xl font-light">{course.title}</h3>
                  <span className="font-mono text-lg text-gold font-medium">{course.price}</span>
                </div>
                
                <ul className="space-y-4 mb-10 flex-1">
                  {course.modules.map((m, i) => (
                    <li key={i} className="flex items-center gap-3 text-xs text-gray-500 uppercase tracking-wider font-medium">
                      <div className="w-1 h-1 bg-gold rounded-full" />
                      {m}
                    </li>
                  ))}
                </ul>

                <button className="w-full border border-ink py-4 text-[10px] font-bold uppercase tracking-widest hover:bg-ink hover:text-white transition-all flex items-center justify-center gap-2">
                  Inscribirme ahora
                  <ArrowUpRight size={14} />
                </button>
                
                <Link 
                  to={`/curso/${course.id}`}
                  className="mt-4 text-center text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-gold transition-colors border-b border-transparent hover:border-gold pb-1 self-center"
                >
                  Ver Programa Detallado
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-24 p-12 bg-concrete/20 flex flex-col lg:flex-row items-center justify-center gap-16 border border-soft-border"
        >
           <div className="flex items-center gap-6">
              <Award size={32} className="text-gold" />
              <div>
                <h4 className="serif text-xl italic font-light">Certificación</h4>
                <p className="text-gray-500 text-xs uppercase tracking-widest mt-1">Validado por Auret Studio</p>
              </div>
           </div>
           <div className="w-px h-10 bg-soft-border hidden lg:block"></div>
           <div className="flex items-center gap-6">
              <ExternalLink size={32} className="text-gold" />
              <div>
                <h4 className="serif text-xl italic font-light">Acceso</h4>
                <p className="text-gray-500 text-xs uppercase tracking-widest mt-1">Contenido Vitalicio</p>
              </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
};
