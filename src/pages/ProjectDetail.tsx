/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { PROJECTS } from '../data';
import { ArrowLeft, MapPin, Calendar, Maximize2, Share2 } from 'lucide-react';

export const ProjectDetail = () => {
  const { id } = useParams();
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-paper">
        <div className="text-center">
          <h2 className="serif text-4xl mb-6">Proyecto no encontrado</h2>
          <Link to="/arquitectura" className="text-gold uppercase tracking-widest text-xs font-bold border-b border-gold pb-1">
            Volver al portafolio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-paper min-h-screen pt-32 pb-40">
      <div className="max-w-7xl mx-auto px-6">
        {/* Navigation */}
        <Link 
          to="/arquitectura" 
          className="inline-flex items-center gap-2 text-gray-400 hover:text-ink transition-colors mb-12 uppercase tracking-widest text-[10px] font-bold"
        >
          <ArrowLeft size={16} />
          Volver a Proyectos
        </Link>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          <div className="lg:col-span-8">
            <motion.div 
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[16/9] overflow-hidden border border-soft-border bg-concrete"
            >
              <img 
                src={project.image} 
                className="w-full h-full object-cover" 
                alt={project.title}
              />
            </motion.div>
          </div>
          
          <div className="lg:col-span-4 flex flex-col justify-center">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block"
            >
              {project.category}
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="serif text-5xl md:text-7xl mb-8 leading-none italic font-light"
            >
              {project.title}
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="space-y-6 pt-8 border-t border-soft-border"
            >
              <div className="flex items-center gap-4">
                <MapPin size={18} className="text-gold" />
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Ubicación</p>
                  <p className="text- ink text-sm">Santo Domingo, RD</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Calendar size={18} className="text-gold" />
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Año</p>
                  <p className="text-ink text-sm">2023 - 2024</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Maximize2 size={18} className="text-gold" />
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Área</p>
                  <p className="text-ink text-sm">340 m²</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          <div className="lg:col-span-7">
            <h2 className="serif text-3xl mb-10 italic">El Concepto</h2>
            <div className="space-y-6 text-gray-500 font-light leading-relaxed text-xl">
              <p>
                Este proyecto representa la maduración del lenguaje arquitectónico de Auret. Se buscó una integración total con el entorno natural, utilizando materiales honestos como el concreto visto y la madera de origen local.
              </p>
              <p>
                La distribución espacial prioriza la circulación de aire natural y la entrada de luz cenital, creando atmósferas que cambian a lo largo del día según la incidencia solar.
              </p>
            </div>
            
            <div className="mt-16 grid grid-cols-2 gap-4">
               <img src={`https://picsum.photos/seed/${project.id}1/800/600`} className="w-full aspect-square object-cover border border-soft-border grayscale hover:grayscale-0 transition-all cursor-crosshair" />
               <img src={`https://picsum.photos/seed/${project.id}2/800/600`} className="w-full aspect-square object-cover border border-soft-border grayscale hover:grayscale-0 transition-all cursor-crosshair" />
            </div>
          </div>

          <div className="lg:col-span-5">
             <div className="bg-white p-12 border border-soft-border sticky top-32">
                <h3 className="serif text-2xl mb-8 italic">Ficha Técnica</h3>
                <ul className="space-y-6">
                   <li className="flex justify-between items-end border-b border-soft-border pb-4">
                      <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Arquitecta Directora</span>
                      <span className="text-sm font-medium">Alendy Ureña</span>
                   </li>
                   <li className="flex justify-between items-end border-b border-soft-border pb-4">
                      <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Colaboradores</span>
                      <span className="text-sm font-medium">Team Auret Studio</span>
                   </li>
                   <li className="flex justify-between items-end border-b border-soft-border pb-4">
                      <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Material Predominante</span>
                      <span className="text-sm font-medium">Concreto, Cristal, Piedra</span>
                   </li>
                   <li className="flex justify-between items-end border-b border-soft-border pb-4">
                      <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Fase</span>
                      <span className="text-sm font-medium">Finalizado</span>
                   </li>
                </ul>

                <button className="w-full mt-12 bg-ink text-white py-6 text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-gold transition-colors">
                  <Share2 size={16} />
                  Compartir Proyecto
                </button>
             </div>
          </div>
        </div>
        {/* Additional Details Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 pt-24 border-t border-soft-border"
        >
          <h2 className="serif text-4xl mb-16 italic">Detalles Adicionales</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold mb-8">Servicios Realizados</h3>
              <ul className="space-y-4">
                {['Diseño Arquitectónico Integral', 'Visualización 3D Avanzada', 'Planificación Espacial', 'Consultoría de Materiales'].map((service, i) => (
                  <li key={i} className="flex items-center gap-4 text-gray-500 font-light">
                    <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                    {service}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-gray-400 font-light text-sm leading-relaxed italic">
                * Cada etapa fue supervisada bajo los estándares de calidad de Auret Studio.
              </p>
            </div>
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold mb-8">Materiales Utilizados</h3>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-widest mb-4">Estructurales</h4>
                  <p className="text-gray-500 font-light text-sm">Concreto visto, acero reforzado, mampostería técnica.</p>
                </div>
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-widest mb-4">Acabados</h4>
                  <p className="text-gray-500 font-light text-sm">Madera de roble, mármol travertino, cristal templado.</p>
                </div>
              </div>
              <p className="mt-8 text-gray-400 font-light text-sm leading-relaxed">
                Selección curada de materiales que garantizan durabilidad y una estética atemporal coherente con el entorno.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
