/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Instagram, MessageCircle } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

export const Contact = () => {
  return (
    <section className="py-32 md:py-48 bg-paper grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden">
      <div className="p-8 md:p-24 flex flex-col justify-center border-r border-soft-border">
        <SectionHeading title="Contacto" subtitle="Hablemos de tu visión" />
        <p className="text-xl text-gray-500 mb-16 font-light leading-relaxed max-w-md">
          ¿Buscas una formación específica o iniciar un proyecto arquitectónico? Estamos a un clic de distancia.
        </p>
        
        <div className="space-y-10">
           <div className="flex items-center gap-10 p-6 bg-white border border-soft-border mb-6">
              <div className="w-20 h-20 bg-paper grayscale overflow-hidden shrink-0">
                 <img 
                  src="/src/alendy-contact.jpg" 
                  alt="Arq. Alendy Ureña" 
                  className="w-full h-full object-cover"
                 />
              </div>
              <div>
                 <p className="text-ink font-serif text-lg italic mb-1">"Hablemos sobre cómo elevar tu próximo proyecto."</p>
                 <p className="text-[9px] uppercase font-bold tracking-widest text-gold">Arq. Alendy Ureña</p>
              </div>
           </div>

           <div className="flex items-center gap-6 group cursor-pointer">
              <Instagram size={20} className="text-gold" />
              <div>
                 <p className="text-[9px] uppercase font-bold tracking-widest text-gray-400">Instagram</p>
                 <p className="serif text-2xl italic font-light group-hover:text-gold transition-colors">@auret.arch</p>
              </div>
           </div>
           <div className="flex items-center gap-6 group cursor-pointer">
              <MessageCircle size={20} className="text-gold" />
              <div>
                 <p className="text-[9px] uppercase font-bold tracking-widest text-gray-400">Mensajes Directos</p>
                 <p className="serif text-2xl italic font-light group-hover:text-gold transition-colors">+54 11 2345 6789</p>
              </div>
           </div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="bg-white p-8 md:p-24 flex flex-col justify-center"
      >
         <form className="space-y-10">
            <div className="space-y-3">
               <label className="text-[9px] uppercase font-bold tracking-[0.3em] text-gray-400">Nombre</label>
               <input type="text" className="w-full px-0 py-3 border-b border-soft-border focus:border-gold outline-none transition-colors bg-transparent" />
            </div>
            <div className="space-y-3">
               <label className="text-[9px] uppercase font-bold tracking-[0.3em] text-gray-400">Email</label>
               <input type="email" className="w-full px-0 py-3 border-b border-soft-border focus:border-gold outline-none transition-colors bg-transparent" />
            </div>
            <div className="space-y-3">
               <label className="text-[9px] uppercase font-bold tracking-[0.3em] text-gray-400">Mensaje</label>
               <textarea rows={4} className="w-full px-0 py-3 border-b border-soft-border focus:border-gold outline-none transition-colors resize-none bg-transparent"></textarea>
            </div>
            <button className="bg-ink text-white py-6 px-12 text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-gold transition-all block w-full">
               Enviar Formulario
            </button>
         </form>
      </motion.div>
    </section>
  );
};
