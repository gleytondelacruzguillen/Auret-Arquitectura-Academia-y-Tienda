/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import { 
  Plus, 
  Search, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  Eye, 
  LayoutGrid, 
  List,
  Filter,
  Users
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../../components/ui/table';
import { ADMIN_COURSES } from '../../data/adminMock';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '../../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';

export const Courses = () => {
  const [isGrid, setIsGrid] = React.useState(false);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="serif text-4xl mb-2 italic">Cursos</h1>
          <p className="text-gray-500 text-sm font-light">Gestiona tu oferta educativa y el contenido de la academia.</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-ink text-white gap-2 font-bold uppercase tracking-widest text-[10px] px-6">
              <Plus size={16} /> Crear Curso Nuevo
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl bg-paper">
            <DialogHeader>
              <DialogTitle className="serif text-3xl italic">Nuevo Curso</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6">
              <div className="space-y-2">
                 <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Título del Curso</label>
                 <Input placeholder="Ej: V-Ray para expertos" className="bg-gray-50" />
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Precio (USD)</label>
                 <Input type="number" placeholder="199" className="bg-gray-50" />
              </div>
              <div className="md:col-span-2 space-y-2">
                 <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Descripción Breve</label>
                 <textarea className="w-full h-24 bg-gray-50 rounded-md border border-input p-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold" placeholder="Describe de qué trata el curso..." />
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Nivel</label>
                 <Select>
                    <SelectTrigger className="bg-gray-50">
                       <SelectValue placeholder="Selecciona un nivel" />
                    </SelectTrigger>
                    <SelectContent>
                       <SelectItem value="basico">Básico</SelectItem>
                       <SelectItem value="intermedio">Intermedio</SelectItem>
                       <SelectItem value="avanzado">Avanzado</SelectItem>
                    </SelectContent>
                 </Select>
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Imagen de Portada</label>
                 <div className="h-10 border border-dashed border-soft-border rounded-md flex items-center justify-center bg-gray-50 text-xs text-gray-400 cursor-pointer hover:bg-gray-100 transition-colors">
                    Click para subir imagen
                 </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="ghost" className="text-[10px] font-bold uppercase tracking-widest">Cancelar</Button>
              <Button className="bg-ink text-white text-[10px] font-bold uppercase tracking-widest px-8">Guardar Borrador</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between">
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <Input placeholder="Buscar por título..." className="pl-10 bg-white" />
          </div>
          <Button variant="outline" size="icon" className="shrink-0"><Filter size={16} /></Button>
        </div>
        <div className="flex items-center bg-white border border-soft-border rounded-lg p-1">
          <Button 
            variant={!isGrid ? 'default' : 'ghost'} 
            size="sm" 
            className={`h-8 w-8 p-0 ${!isGrid ? 'bg-ink text-white' : 'text-gray-400'}`}
            onClick={() => setIsGrid(false)}
          >
            <List size={16} />
          </Button>
          <Button 
            variant={isGrid ? 'default' : 'ghost'} 
            size="sm" 
            className={`h-8 w-8 p-0 ${isGrid ? 'bg-ink text-white' : 'text-gray-400'}`}
            onClick={() => setIsGrid(true)}
          >
            <LayoutGrid size={16} />
          </Button>
        </div>
      </div>

      {/* Courses List */}
      <div className="bg-white border border-soft-border rounded-xl overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="border-b border-soft-border">
              <TableHead className="text-[10px] uppercase tracking-widest font-bold font-sans h-12">Título del Curso</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold font-sans h-12">Precio</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold font-sans h-12">Estudiantes</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold font-sans h-12 text-center">Estado</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold font-sans h-12">Creado</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold font-sans h-12 text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ADMIN_COURSES.map((course) => (
              <TableRow key={course.id} className="hover:bg-gray-50/80 transition-colors border-b border-soft-border last:border-0 group">
                <TableCell className="py-5">
                  <div className="flex items-center gap-3">
                     <div className="w-12 h-8 bg-concrete grayscale group-hover:grayscale-0 transition-all rounded overflow-hidden">
                        <img src={`https://picsum.photos/seed/c${course.id}/100/100`} className="w-full h-full object-cover" />
                     </div>
                     <span className="font-semibold text-sm">{course.title}</span>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-sm text-gray-500">{course.price}</TableCell>
                <TableCell className="text-sm">
                  <div className="flex items-center gap-2">
                    <Users size={14} className="text-gray-400" />
                    {course.students}
                  </div>
                </TableCell>
                <TableCell className="text-center">
                  <Badge variant="outline" className={`${
                    course.status === 'Activo' 
                      ? 'border-green-200 text-green-600 bg-green-50' 
                      : 'border-amber-200 text-amber-600 bg-amber-50'
                  } text-[9px] uppercase tracking-widest font-bold`}>
                    {course.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-xs text-gray-400 font-medium font-mono">{course.date}</TableCell>
                <TableCell className="text-right">
                   <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-ink"><Eye size={16} /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-ink"><Edit2 size={16} /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-red-500"><Trash2 size={16} /></Button>
                   </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
         <p className="text-xs text-gray-400 font-medium">Mostrando 1-3 de 12 cursos</p>
         <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled className="text-[10px] font-bold uppercase tracking-widest">Anterior</Button>
            <Button variant="outline" size="sm" className="text-[10px] font-bold uppercase tracking-widest">Siguiente</Button>
         </div>
      </div>
    </div>
  );
};
