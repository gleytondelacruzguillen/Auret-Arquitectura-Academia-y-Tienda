/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  Search, 
  Mail, 
  Download,
  Filter,
  CheckCircle2,
  Clock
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
import { ADMIN_STUDENTS } from '../../data/adminMock';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Badge } from '../../components/ui/badge';
import { Progress } from "../../components/ui/progress";

export const Students = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="serif text-4xl mb-2 italic">Estudiantes</h1>
          <p className="text-gray-500 text-sm font-light">Seguimiento de progreso y gestión de la base de alumnos.</p>
        </div>
        <Button variant="outline" className="gap-2 font-bold uppercase tracking-widest text-[10px] px-6">
           <Download size={16} /> Exportar CSV
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between">
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <Input placeholder="Buscar por nombre o email..." className="pl-10 bg-white" />
          </div>
          <Button variant="outline" className="gap-2 text-[10px] font-bold uppercase tracking-widest"><Filter size={16} /> Filtros</Button>
        </div>
        <div className="flex items-center gap-2">
           <Badge variant="secondary" className="bg-ink text-white font-bold text-[9px] uppercase tracking-widest px-3">Todos (2,431)</Badge>
           <Badge variant="ghost" className="text-gray-400 font-bold text-[9px] uppercase tracking-widest px-3 hover:text-ink">Nuevos</Badge>
           <Badge variant="ghost" className="text-gray-400 font-bold text-[9px] uppercase tracking-widest px-3 hover:text-ink">Inactivos</Badge>
        </div>
      </div>

      <div className="bg-white border border-soft-border rounded-xl overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="border-b border-soft-border">
              <TableHead className="text-[10px] uppercase tracking-widest font-bold font-sans h-12">Alumno</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold font-sans h-12">Curso</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold font-sans h-12">Ingreso</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold font-sans h-12">Progreso</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold font-sans h-12 text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ADMIN_STUDENTS.map((student) => (
              <TableRow key={student.id} className="hover:bg-gray-50/80 transition-colors border-b border-soft-border last:border-0 group">
                <TableCell className="py-5">
                  <div className="flex items-center gap-3">
                     <Avatar className="h-9 w-9 grayscale">
                        <AvatarImage src={`https://picsum.photos/seed/s${student.id}/100`} />
                        <AvatarFallback>{student.name.substring(0,2).toUpperCase()}</AvatarFallback>
                     </Avatar>
                     <div className="flex flex-col">
                        <span className="font-semibold text-sm">{student.name}</span>
                        <span className="text-[10px] text-gray-400 font-medium">{student.email}</span>
                     </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{student.course}</span>
                    <span className="text-[9px] uppercase tracking-widest text-gold font-bold">Plan Premium</span>
                  </div>
                </TableCell>
                <TableCell className="text-xs text-gray-400 font-medium font-mono">{student.date}</TableCell>
                <TableCell className="w-[200px]">
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center text-[10px] font-bold">
                       <span className={student.progress === 100 ? 'text-green-500' : 'text-ink'}>{student.progress}%</span>
                       {student.progress === 100 && <CheckCircle2 size={12} className="text-green-500" />}
                    </div>
                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                       <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${student.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={`h-full ${student.progress === 100 ? 'bg-green-500' : 'bg-gold'}`}
                       />
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                   <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-gold transition-colors">
                      <Mail size={16} />
                   </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination component logic simplified for frontend-only */}
      <div className="flex items-center justify-between">
         <p className="text-xs text-gray-400 font-medium">Resultados de búsqueda: 4 alumnos encontrados</p>
         <div className="flex items-center gap-1">
            {[1, 2, 3].map(p => (
              <Button key={p} variant={p === 1 ? 'default' : 'ghost'} size="sm" className={`h-8 w-8 p-0 text-[10px] font-bold ${p === 1 ? 'bg-ink text-white' : 'text-gray-400'}`}>
                {p}
              </Button>
            ))}
         </div>
      </div>
    </div>
  );
};
