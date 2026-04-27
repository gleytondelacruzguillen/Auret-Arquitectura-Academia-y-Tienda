/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Building2, 
  Calendar, 
  DollarSign, 
  MapPin, 
  MoreHorizontal, 
  Plus,
  ArrowRight
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { ADMIN_PROJECTS } from '../../data/adminMock';
import { Badge } from '../../components/ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '../../components/ui/dropdown-menu';

// We need DropdownMenu from shadcn, let's assume it's installed or we'll use a simpler trigger
export const Projects = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="serif text-4xl mb-2 italic">Proyectos Arq</h1>
          <p className="text-gray-500 text-sm font-light">Seguimiento de proyectos activos y nuevos clientes de diseño.</p>
        </div>
        <Button className="bg-ink text-white gap-2 font-bold uppercase tracking-widest text-[10px] px-6">
           <Plus size={16} /> Nuevo Proyecto
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
         {ADMIN_PROJECTS.map((project) => (
           <Card key={project.id} className="border-soft-border shadow-sm overflow-hidden group hover:shadow-md transition-shadow">
             <div className="h-2 bg-gold/20 relative">
               <div 
                 className={`h-full bg-gold transition-all duration-1000`}
                 style={{ 
                   width: project.status === 'Entregado' ? '100%' : 
                          project.status === 'Construcción' ? '70%' : 
                          project.status === 'Diseño' ? '40%' : '10%' 
                 }}
               />
             </div>
             <CardContent className="p-6">
                <div className="flex justify-between items-start mb-6">
                   <div className="p-2 bg-concrete/10 rounded-lg group-hover:bg-gold/10 transition-colors">
                      <Building2 className="text-gold" size={20} />
                   </div>
                   <Badge variant="outline" className={`text-[9px] uppercase tracking-widest font-bold border-gold/30 text-gold bg-gold/5`}>
                      {project.status}
                   </Badge>
                </div>

                <h3 className="serif text-xl font-bold mb-1 truncate">{project.client}</h3>
                <p className="text-xs text-gray-400 font-medium mb-4">{project.type}</p>

                <div className="space-y-3 mb-6">
                   <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Calendar size={14} className="text-gray-400" />
                      <span>Inicio: {project.startDate}</span>
                   </div>
                   <div className="flex items-center gap-2 text-xs text-gray-500">
                      <DollarSign size={14} className="text-gray-400" />
                      <span className="font-mono">{project.budget}</span>
                   </div>
                   <div className="flex items-center gap-2 text-xs text-gray-500">
                      <MapPin size={14} className="text-gray-400" />
                      <span>Santo Domingo</span>
                   </div>
                </div>

                <Button variant="outline" className="w-full text-[10px] font-bold uppercase tracking-widest group-hover:bg-ink group-hover:text-white transition-all">
                   Ver Detalles <ArrowRight size={14} className="ml-2" />
                </Button>
             </CardContent>
           </Card>
         ))}
      </div>

      {/* Quick Stats Banner */}
      <div className="bg-ink text-white p-10 rounded-xl relative overflow-hidden">
         <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
         <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
               <p className="text-gold uppercase tracking-widest text-[10px] font-bold mb-4">Pipeline Total</p>
               <h4 className="text-4xl font-light serif italic">$272,000 USD</h4>
            </div>
            <div>
               <p className="text-gold uppercase tracking-widest text-[10px] font-bold mb-4">Proyectos en Curso</p>
               <h4 className="text-4xl font-light serif italic">8 Activos</h4>
            </div>
            <div>
               <p className="text-gold uppercase tracking-widest text-[10px] font-bold mb-4">Tasa de Entrega</p>
               <h4 className="text-4xl font-light serif italic">98% a tiempo</h4>
            </div>
         </div>
      </div>
    </div>
  );
};
