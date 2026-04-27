/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Bell, 
  Lock, 
  Globe, 
  Wallet, 
  ShieldCheck,
  ChevronRight,
  Monitor
} from 'lucide-react';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';

// Note: Switch might not be in our shadcn list yet, I'll use a button style for now if not found
// Checking shadcn list... I added select but not switch. I'll stick to basic components.

export const Settings = () => {
  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="serif text-4xl mb-2 italic">Configuración</h1>
        <p className="text-gray-500 text-sm font-light">Personaliza el funcionamiento interno de tu panel administrativo.</p>
      </div>

      <div className="space-y-6">
         {[
           { icon: Bell, title: 'Notificaciones', desc: 'Gestiona cómo y cuándo recibes alertas del sistema.', active: true },
           { icon: Lock, title: 'Seguridad', desc: 'Autenticación en dos pasos y gestión de contraseñas.', active: false },
           { icon: Globe, title: 'Idioma y Región', desc: 'Ajusta la zona horaria y el idioma del dashboard.', active: false },
           { icon: Wallet, title: 'Pagos y Facturación', desc: 'Configura tu cuenta de Stripe y visualiza facturas.', active: true },
           { icon: ShieldCheck, title: 'Privacidad', desc: 'Controla qué datos se comparten con terceros.', active: true },
           { icon: Monitor, title: 'Modo Oscuro', desc: 'Cambia entre el tema claro y oscuro del panel.', active: false },
         ].map((setting, i) => (
           <Card key={i} className="border-soft-border group cursor-pointer hover:border-gold/30 transition-all">
             <CardContent className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-5">
                   <div className="p-3 bg-gray-50 rounded-xl text-gray-400 group-hover:text-gold transition-colors">
                      <setting.icon size={22} />
                   </div>
                   <div>
                      <h4 className="font-bold text-sm">{setting.title}</h4>
                      <p className="text-[11px] text-gray-400 font-medium">{setting.desc}</p>
                   </div>
                </div>
                <div className="flex items-center gap-4">
                   {setting.active ? (
                     <span className="text-[9px] font-bold text-green-500 uppercase tracking-widest bg-green-50 px-2 py-0.5 rounded border border-green-100">Configurado</span>
                   ) : (
                     <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest bg-gray-50 px-2 py-0.5 rounded border border-gray-100">Pendiente</span>
                   )}
                   <ChevronRight size={18} className="text-gray-300" />
                </div>
             </CardContent>
           </Card>
         ))}
      </div>

      <div className="pt-8 flex justify-end gap-3">
         <Button variant="ghost" className="text-[10px] font-bold uppercase tracking-widest">Restaurar Valores</Button>
         <Button className="bg-ink text-white text-[10px] font-bold uppercase tracking-widest px-8">Guardar Todos los Cambios</Button>
      </div>
    </div>
  );
};
