/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  User, 
  Camera, 
  Globe, 
  Instagram, 
  Linkedin, 
  Twitter,
  Mail,
  MapPin,
  Save
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Separator } from '../../components/ui/separator';

export const Profile = () => {
  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="serif text-4xl mb-2 italic">Perfil de Marca</h1>
        <p className="text-gray-500 text-sm font-light">Gestiona la identidad visual e información de contacto de Auret.</p>
      </div>

      <Card className="border-soft-border overflow-hidden">
        <div className="h-32 bg-gold/10 relative">
           <button className="absolute bottom-4 right-6 bg-white border border-soft-border p-2 rounded-full shadow-sm hover:bg-gray-50 transition-colors">
              <Camera size={16} className="text-gray-400" />
           </button>
        </div>
        <CardContent className="px-10 pb-10">
           <div className="relative -mt-12 mb-8 flex flex-col md:flex-row items-end gap-6">
              <div className="relative group">
                 <Avatar className="h-32 w-32 border-4 border-white shadow-md grayscale">
                    <AvatarImage src="https://picsum.photos/seed/alendy/200" />
                    <AvatarFallback>AU</AvatarFallback>
                 </Avatar>
                 <button className="absolute inset-0 bg-ink/40 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera size={20} />
                 </button>
              </div>
              <div className="flex-1 pb-2">
                 <h2 className="serif text-3xl font-bold italic">Alendy Ureña</h2>
                 <p className="text-sm text-gray-400 font-medium uppercase tracking-widest">Fundadora & Master Admin @ Auret</p>
              </div>
              <Button className="bg-ink text-white font-bold uppercase tracking-widest text-[10px] px-8 gap-2">
                 <Save size={16} /> Guardar Perfil
              </Button>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6">
                 <div>
                    <h3 className="text-[11px] font-bold uppercase tracking-widest text-gold mb-6">Información General</h3>
                    <div className="space-y-4">
                       <div className="space-y-2">
                          <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Nombre de Marca</label>
                          <Input defaultValue="Auret Architecture & Academy" className="bg-gray-50" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Biografía Pública</label>
                          <textarea className="w-full h-32 bg-gray-50 rounded-md border border-input p-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold" defaultValue="Estudio de arquitectura y academia especializada en diseño contemporáneo..." />
                       </div>
                    </div>
                 </div>
              </div>

              <div className="space-y-6">
                 <div>
                    <h3 className="text-[11px] font-bold uppercase tracking-widest text-gold mb-6">Canales de Contacto</h3>
                    <div className="space-y-4">
                       <div className="flex items-center gap-3">
                          <div className="p-2 bg-gray-100 rounded text-gray-400"><Mail size={18} /></div>
                          <Input defaultValue="contacto@auret.studio" className="flex-1" />
                       </div>
                       <div className="flex items-center gap-3">
                          <div className="p-2 bg-gray-100 rounded text-gray-400"><Globe size={18} /></div>
                          <Input defaultValue="www.auret.studio" className="flex-1" />
                       </div>
                       <div className="flex items-center gap-3">
                          <div className="p-2 bg-gray-100 rounded text-gray-400"><MapPin size={18} /></div>
                          <Input defaultValue="Santo Domingo, República Dominicana" className="flex-1" />
                       </div>
                    </div>
                 </div>

                 <Separator className="my-8" />

                 <div>
                    <h3 className="text-[11px] font-bold uppercase tracking-widest text-gold mb-6">Presencia Social</h3>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-2">
                          <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400"><Instagram size={14} /> Instagram</div>
                          <Input defaultValue="@auret.studio" />
                       </div>
                       <div className="space-y-2">
                          <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400"><Linkedin size={14} /> LinkedIn</div>
                          <Input defaultValue="Alendy Ureña" />
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </CardContent>
      </Card>

      <Card className="border-soft-border p-8 bg-red-50/50 border-red-100">
         <div className="flex items-center justify-between">
            <div>
               <h4 className="font-bold text-red-900 text-sm">Zona de Peligro</h4>
               <p className="text-xs text-red-700/60 font-medium">Borrar la cuenta y todos los datos asociados.</p>
            </div>
            <Button variant="outline" className="border-red-200 text-red-500 hover:bg-red-500 hover:text-white transition-all text-[10px] font-bold uppercase tracking-widest">Eliminar Cuenta</Button>
         </div>
      </Card>
    </div>
  );
};
