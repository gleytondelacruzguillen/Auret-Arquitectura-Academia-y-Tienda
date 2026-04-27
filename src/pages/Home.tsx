/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, GraduationCap, Building2, ShoppingBag } from 'lucide-react';
import { PROJECTS, COURSES, PRODUCTS } from '../data';
import { SectionHeading } from '../components/SectionHeading';

export const Home = () => {
  return (
    <div className="flex flex-col">
      {/* HERO SECTION */}
      <section className="relative min-h-screen grid grid-cols-1 md:grid-cols-12 gap-0 pt-20 border-b border-soft-border">
        <div className="md:col-span-7 bg-white p-8 md:p-20 flex flex-col justify-center border-r border-soft-border">
          <div className="max-w-xl">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block uppercase tracking-[0.3em] text-[10px] font-bold mb-6 text-gold"
            >
              Arquitectura & Educación
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="serif text-5xl md:text-7xl lg:text-8xl mb-8 leading-[1] tracking-tighter"
            >
              Arquitectura, diseño y <span className="italic text-ink font-normal">formación profesional</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-lg md:text-xl font-light text-gray-500 mb-12 leading-relaxed"
            >
              Soluciones arquitectónicas contemporáneas, cursos especializados y recursos digitales para estudiantes y profesionales.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3"
            >
              <Link 
                to="/academia"
                className="group border border-ink py-5 px-2 text-[10px] uppercase tracking-widest font-bold hover:bg-ink hover:text-white transition-all flex items-center justify-center gap-2 text-center"
              >
                <span>🎓 Academia</span>
              </Link>
              <Link 
                to="/arquitectura"
                className="group border border-ink py-5 px-2 text-[10px] uppercase tracking-widest font-bold hover:bg-ink hover:text-white transition-all flex items-center justify-center gap-2 text-center"
              >
                <span>🏗️ Servicios</span>
              </Link>
              <Link 
                to="/tienda"
                className="group border border-ink py-5 px-2 text-[10px] uppercase tracking-widest font-bold hover:bg-ink hover:text-white transition-all flex items-center justify-center gap-2 text-center"
              >
                <span>🛒 Tienda</span>
              </Link>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-20 pt-8 border-t border-soft-border flex items-center gap-12"
            >
              <div className="flex flex-col">
                <span className="text-3xl font-semibold">150+</span>
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Proyectos</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-semibold">2k+</span>
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Alumnos</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-semibold">4.9</span>
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Valoración</span>
              </div>
            </motion.div>
          </div>
        </div>
        
        <div className="md:col-span-5 relative bg-concrete overflow-hidden min-h-[400px]">
          <motion.div 
             initial={{ scale: 1.1, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             transition={{ duration: 1.5 }}
             className="absolute inset-0 bg-cover bg-center mix-blend-multiply opacity-80"
             style={{ backgroundImage: "url('/src/alendy-hero.jpg')" }}
          />
          <div className="absolute bottom-12 right-12 text-right text-white">
            <p className="text-[10px] uppercase tracking-[0.3em] mb-2 opacity-70 font-bold">Liderazgo & Visión</p>
            <h2 className="text-4xl serif font-light italic">Arq. Alendy Ureña</h2>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY SECTION */}
      <section className="py-24 md:py-40 bg-white border-b border-soft-border overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10">
              <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-6 block">Sobre la Fundadora</span>
              <h2 className="serif text-5xl md:text-7xl mb-10 leading-tight font-light italic text-ink">
                Arq. Alendy Ureña
              </h2>
              <p className="text-gray-400 text-xs uppercase tracking-[0.3em] font-bold mb-10">Directora Creativa & Mentora</p>
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="absolute -top-20 -left-20 w-64 h-64 bg-paper rounded-full -z-0 opacity-50"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col md:flex-row gap-12 items-start"
          >
            <div className="w-full md:w-1/2 aspect-[3/4] bg-concrete overflow-hidden border border-soft-border relative group">
               <img 
                src="/src/alendy-portrait.jpg" 
                alt="Arq. Alendy Ureña" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
               />
               <div className="absolute inset-0 border-[20px] border-white/10 pointer-events-none" />
            </div>
            <div className="w-full md:w-1/2 space-y-8 text-gray-500 font-light leading-relaxed text-lg">
              <p>
                Como fundadora de Auret, la Arq. Alendy Ureña lidera un equipo dedicado a la excelencia en el diseño contemporáneo y la formación técnica de vanguardia.
              </p>
              <p>
                Su visión combina la práctica profesional activa con la mentoría académica, asegurando que cada curso no solo enseñe una herramienta, sino un método de trabajo profesional probado en el mercado.
              </p>
              <div className="pt-6">
                <Link to="/arquitectura" className="text-ink text-xs font-bold uppercase tracking-widest border-b border-ink pb-2 hover:text-gold hover:border-gold transition-all">
                  Conoce su visión arquitectónica
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PILLARS / SERVICES PREVIEW */}
      <section className="py-24 border-b border-soft-border bg-paper">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading title="Servicios Integrales" subtitle="Tres pilares, una misma visión" />
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.2 }
              }
            }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
          >
            {[
              { icon: GraduationCap, title: 'Academia Online', link: '/academia', desc: 'Formación técnica especializada en software de arquitectura y diseño. Del concepto al render.' },
              { icon: Building2, title: 'Proyectos Arq', link: '/arquitectura', desc: 'Diseño residencial y comercial con enfoque minimalista contemporáneo y precisión técnica.' },
              { icon: ShoppingBag, title: 'E-Shop Digital', link: '/tienda', desc: 'Recursos, plantillas y bloques listos para elevar el nivel de tus entregas y proyectos.' },
            ].map((pillar, i) => (
              <motion.div 
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                }}
                whileHover={{ y: -10 }}
                className="bg-white p-12 border border-soft-border group"
              >
                <pillar.icon size={44} className="text-gold mb-8 transition-transform group-hover:scale-110" />
                <h3 className="serif text-3xl mb-4 italic">{pillar.title}</h3>
                <p className="text-gray-500 font-light mb-8 text-sm leading-relaxed">
                  {pillar.desc}
                </p>
                <Link to={pillar.link} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest group-hover:text-gold transition-colors">
                  Explorar <ArrowUpRight size={14} />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* RECENT PROJECTS PREVIEW */}
      <section className="py-24 bg-white border-b border-soft-border">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading title="Obra Seleccionada" subtitle="Calidad sobre cantidad" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PROJECTS.slice(0, 2).map((project, idx) => (
              <Link key={project.id} to={`/proyecto/${project.id}`}>
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1, delay: idx * 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative h-[600px] overflow-hidden border border-soft-border cursor-pointer bg-ink"
                >
                  <motion.img 
                    initial={{ scale: 1.1 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2 }}
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-60 group-hover:scale-105 transition-all duration-1000" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-10 left-10 text-white translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-2 block">{project.category}</span>
                    <h4 className="serif text-4xl italic font-light mb-4">{project.title}</h4>
                    <div className="flex items-center gap-2 text-[9px] uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                       Explorar Proyecto <ArrowUpRight size={12} />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/arquitectura" className="border border-ink py-6 px-16 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-ink hover:text-white transition-all inline-block">
              Ver todos los proyectos
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED COURSES PREVIEW */}
      <section className="py-24 bg-paper">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 text-center md:text-left">
            <SectionHeading title="Últimos Cursos" subtitle="Prepárate para el mercado real" />
            <Link to="/academia" className="mb-20 text-[10px] font-bold uppercase tracking-widest border-b border-ink pb-2 hover:text-gold hover:border-gold transition-all">
              Ver malla curricular completa
            </Link>
          </div>
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {COURSES.slice(0, 3).map((course, idx) => (
              <motion.div 
                key={course.id} 
                variants={{
                  hidden: { opacity: 0, scale: 0.95 },
                  show: { opacity: 1, scale: 1, transition: { duration: 0.6 } }
                }}
                className="bg-white border border-soft-border flex flex-col group overflow-hidden"
              >
                <div className="aspect-video relative overflow-hidden grayscale group-hover:grayscale-0 transition-all border-b border-soft-border">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                </div>
                <div className="p-8">
                  <h4 className="serif text-2xl mb-4 italic">{course.title}</h4>
                  <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest mb-6">{course.level}</p>
                  <Link to={`/academia`} className="text-gold text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                    Detalles del curso <ArrowUpRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIAL / TRUST AREA */}
      <section className="py-24 bg-ink text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <span className="text-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-10 block">Reconocimiento</span>
            <blockquote className="serif text-4xl md:text-6xl italic font-light leading-snug mb-12">
              "Auret no solo me enseñó a usar el software, me enseñó a pensar como un arquitecto del siglo XXI."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-10 h-px bg-gold/50" />
              <p className="text-concrete/60 uppercase tracking-widest text-[11px] font-bold">Estudiante de Masterclass V-Ray</p>
              <div className="w-10 h-px bg-gold/50" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-24 md:py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="serif text-5xl md:text-8xl mb-12 leading-none tracking-tighter">¿Comenzamos tu <br className="hidden md:block"/> <span className="italic text-gold">próximo paso?</span></h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/contacto" className="bg-ink text-white py-6 px-16 text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-gold transition-all">
              Habla con un asesor
            </Link>
            <Link to="/tienda" className="border border-ink py-6 px-16 text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-ink hover:text-white transition-all">
              Explora recursos
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

