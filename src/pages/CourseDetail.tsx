/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  PlayCircle, 
  Clock, 
  CheckCircle2, 
  Lock, 
  ChevronDown, 
  ChevronUp,
  ChevronRight,
  Award,
  Video,
  FileText
} from 'lucide-react';
import * as React from 'react';
import { COURSES } from '../data';
import { SectionHeading } from '../components/SectionHeading';

export const CourseDetail = () => {
  const { id } = useParams<{ id: string }>();
  const course = COURSES.find(c => c.id === id);
  const [expandedModules, setExpandedModules] = React.useState<number[]>([0]);

  if (!course) {
    return (
      <div className="py-48 text-center bg-paper">
        <h2 className="serif text-3xl mb-8">Curso no encontrado</h2>
        <Link to="/academia" className="text-gold uppercase tracking-widest text-[10px] font-bold border-b border-gold pb-1">
          Volver a la academia
        </Link>
      </div>
    );
  }

  const toggleModule = (index: number) => {
    if (expandedModules.includes(index)) {
      setExpandedModules(expandedModules.filter(i => i !== index));
    } else {
      setExpandedModules([...expandedModules, index]);
    }
  };

  return (
    <div className="bg-paper min-h-screen">
      {/* Header Section */}
      <section className="pt-32 pb-20 border-b border-soft-border">
        <div className="max-w-7xl mx-auto px-6">
          <Link to="/academia" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-ink transition-colors mb-12">
            <ArrowLeft size={14} /> Volver a cursos
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-gold uppercase tracking-widest text-[10px] font-bold mb-4 block">{course.level}</span>
              <h1 className="serif text-5xl md:text-6xl mb-8 italic">{course.title}</h1>
              <p className="text-gray-500 font-light text-lg max-w-xl mb-10 leading-relaxed">
                {course.description}
              </p>
              
              <div className="flex flex-wrap gap-8 items-center pt-8 border-t border-soft-border">
                 <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-widest text-gray-400 font-bold mb-1">Duración</span>
                    <span className="text-sm font-medium">8.5 HORAS</span>
                 </div>
                 <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-widest text-gray-400 font-bold mb-1">Lecciones</span>
                    <span className="text-sm font-medium">24 CLASES</span>
                 </div>
                 <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-widest text-gray-400 font-bold mb-1">Inversión</span>
                    <span className="serif text-2xl text-gold">{course.price}</span>
                 </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mt-12"
              >
                <button className="relative group bg-ink text-white px-12 py-5 text-[10px] font-bold uppercase tracking-widest overflow-hidden transition-all hover:pr-16 active:scale-95 shadow-xl shadow-ink/10">
                  <span className="relative z-10 flex items-center gap-3">
                    Comprar Ahora <CheckCircle2 size={16} className="text-gold" />
                  </span>
                  <div className="absolute right-0 top-0 h-full w-0 bg-gold group-hover:w-12 transition-all duration-300 flex items-center justify-center">
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                    >
                      <ChevronRight size={16} className="text-ink" />
                    </motion.div>
                  </div>
                  <motion.div 
                    animate={{ opacity: [0, 0.1, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 bg-white"
                  />
                </button>
                <div className="flex items-center gap-4 mt-6">
                   <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest flex items-center gap-2">
                     <Lock size={10} /> Pago Seguro Protegido
                   </p>
                   <div className="w-1 h-1 bg-gray-200 rounded-full" />
                   <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">
                     Acceso de por vida
                   </p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-video overflow-hidden border border-soft-border shadow-2xl group"
            >
               <img src={course.image} alt={course.title} className="w-full h-full object-cover grayscale opacity-80" />
               <div className="absolute inset-0 bg-ink/20 group-hover:bg-ink/10 transition-colors flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 text-white cursor-pointer hover:scale-110 active:scale-95 transition-all">
                     <PlayCircle size={40} fill="currentColor" strokeWidth={1} />
                  </div>
               </div>
               <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-paper/90 backdrop-blur-sm px-4 py-2 border border-soft-border rounded-full shadow-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-[9px] font-bold uppercase tracking-widest">Vista Previa Disponible</span>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Curriculum / Modules Section */}
      <section className="py-32">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeading 
            title="Contenido del Curso" 
            subtitle="Plan de estudios detallado módulo por módulo"
            centered
          />

          <div className="mt-16 space-y-6">
             {course.curriculum.map((module, mIndex) => (
               <div key={mIndex} className="border border-soft-border bg-white overflow-hidden">
                  <div className="p-8 flex items-center justify-between">
                     <div className="flex items-center gap-6">
                        <span className="serif text-2xl text-gold/30 font-bold italic line-height-none">
                           {(mIndex + 1).toString().padStart(2, '0')}
                        </span>
                        <div className="text-left">
                           <h3 className="text-sm font-bold uppercase tracking-widest">{module.title}</h3>
                           <p className="text-[10px] text-gray-400 font-medium uppercase mt-1">
                              {module.lessons.length} LECCIONES · {module.lessons.reduce((acc, curr) => acc + parseInt(curr.duration.split(':')[0]), 0)}m TOTAL
                           </p>
                        </div>
                     </div>
                     <button 
                       onClick={() => toggleModule(mIndex)}
                       className="flex items-center gap-2 px-4 py-2 bg-gray-50 border border-soft-border hover:bg-gold hover:text-white hover:border-gold transition-all text-[9px] font-bold uppercase tracking-widest rounded-full group"
                     >
                        {expandedModules.includes(mIndex) ? 'Contraer' : 'Expandir'}
                        <div className="transition-transform duration-300" style={{ transform: expandedModules.includes(mIndex) ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                           <ChevronDown size={14} />
                        </div>
                     </button>
                  </div>

                  {/* Lesson 0 (Always Visible Review) */}
                  <div className="px-8 pb-4">
                     <div className="flex items-center justify-between p-4 bg-gray-50/50 border border-soft-border hover:border-gold/30 transition-all group">
                        <div className="flex items-center gap-4">
                           {mIndex === 0 ? (
                             <PlayCircle size={18} className="text-gold" />
                           ) : (
                             <Lock size={18} className="text-gray-300" />
                           )}
                           <span className={`text-xs font-medium ${mIndex === 0 ? 'text-ink' : 'text-gray-400'}`}>
                              {module.lessons[0].title}
                           </span>
                        </div>
                        <div className="flex items-center gap-4">
                           <span className="text-[10px] font-mono text-gray-400">{module.lessons[0].duration}</span>
                           {mIndex === 0 && (
                             <span className="text-[8px] bg-gold text-white px-2 py-0.5 rounded font-bold uppercase tracking-widest">Vista Previa</span>
                           )}
                        </div>
                     </div>
                  </div>

                  {/* Rest of the lessons (Toggleable) */}
                  <AnimatePresence>
                     {expandedModules.includes(mIndex) && module.lessons.length > 1 && (
                       <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                       >
                          <div className="px-8 pb-8 space-y-2">
                             {module.lessons.slice(1).map((lesson, lIndex) => (
                               <div 
                                key={lIndex} 
                                className="flex items-center justify-between p-4 bg-white border border-soft-border hover:border-gold/30 transition-all group"
                               >
                                  <div className="flex items-center gap-4">
                                     <Lock size={18} className="text-gray-300" />
                                     <span className="text-xs font-medium text-gray-400">
                                        {lesson.title}
                                     </span>
                                  </div>
                                  <div className="flex items-center gap-4">
                                     <span className="text-[10px] font-mono text-gray-400">{lesson.duration}</span>
                                  </div>
                               </div>
                             ))}
                          </div>
                       </motion.div>
                     )}
                  </AnimatePresence>
               </div>
             ))}
          </div>

          <div className="mt-20 p-12 bg-white border border-soft-border text-center">
             <SectionHeading 
                title="Transforma tu Carrera" 
                subtitle="Obtén acceso inmediato a todo el contenido y comunidad exclusiva."
                centered
             />
             <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
                <button className="bg-ink text-white px-12 py-5 text-[10px] font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all w-full sm:w-auto">
                   Comprar ahora · {course.price}
                </button>
                <div className="flex items-center gap-3 text-gold">
                   <CheckCircle2 size={24} />
                   <span className="text-[10px] font-bold uppercase tracking-widest text-ink">Garantía de Satisfacción</span>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Benefits Banner */}
      <section className="py-20 bg-ink text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
           <div className="space-y-4">
              <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center mx-auto text-gold">
                 <Video size={24} />
              </div>
              <h4 className="serif text-xl italic">Clases en 4K</h4>
              <p className="text-gray-500 text-[10px] uppercase tracking-widest leading-relaxed">Máxima nitidez para apreciar cada detalle técnico.</p>
           </div>
           <div className="space-y-4">
              <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center mx-auto text-gold">
                 <FileText size={24} />
              </div>
              <h4 className="serif text-xl italic">Recursos Descargables</h4>
              <p className="text-gray-500 text-[10px] uppercase tracking-widest leading-relaxed">PDFs, plantillas y archivos base para cada módulo.</p>
           </div>
           <div className="space-y-4">
              <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center mx-auto text-gold">
                 <Award size={24} />
              </div>
              <h4 className="serif text-xl italic">Certificado Final</h4>
              <p className="text-gray-500 text-[10px] uppercase tracking-widest leading-relaxed">Avalado por Auret Studio al completar el 100%.</p>
           </div>
        </div>
      </section>
    </div>
  );
};
