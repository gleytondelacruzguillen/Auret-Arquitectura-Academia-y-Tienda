/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Logo } from './Logo';

export const Footer = () => (
  <footer className="bg-ink text-white pt-12 pb-6 px-12 border-t border-white/10 uppercase tracking-widest text-[9px] font-bold">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center mb-12">
      <div className="flex items-center gap-6">
         <Logo variant="dark" className="h-20 w-auto" />
         <div className="flex flex-col gap-1">
            <span className="opacity-40">Cursos Destacados</span>
            <span className="text-white font-medium">AutoCAD Expert · Revit Master</span>
         </div>
      </div>

      <div className="flex flex-col items-center gap-1">
         <span className="opacity-40">Novedad Especial</span>
         <span className="text-white font-medium italic serif normal-case text-xs text-center">Plantillas Portafolio Premium</span>
      </div>

      <div className="flex justify-end items-center gap-8">
         <span className="opacity-40 hidden md:block">¿Necesitas ayuda?</span>
         <a href="#" className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full flex items-center gap-2 transition-colors uppercase tracking-widest">
            WhatsApp 24/7
         </a>
      </div>
    </div>
    
    <div className="flex flex-col md:flex-row justify-between items-center pt-6 border-t border-white/5 opacity-30 gap-4">
       <span>© 2024 Auret Studio. Todos los derechos reservados.</span>
       <div className="flex gap-6">
          <a href="/admin" className="hover:text-gold transition-colors">Acceso Administrativo</a>
          <a href="#" className="hover:text-gold transition-colors">Términos y Condiciones</a>
       </div>
    </div>
  </footer>
);
