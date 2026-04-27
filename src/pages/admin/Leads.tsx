/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Search, 
  Phone, 
  Mail, 
  MessageCircle, 
  MoreHorizontal,
  CheckCircle2,
  Clock,
  ExternalLink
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
import { ADMIN_LEADS } from '../../data/adminMock';
import { Badge } from '../../components/ui/badge';

export const Leads = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="serif text-4xl mb-2 italic">Leads / Contactos</h1>
          <p className="text-gray-500 text-sm font-light">Gestiona las consultas entrantes y realiza seguimiento de ventas.</p>
        </div>
      </div>

      <div className="bg-white border border-soft-border rounded-xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-soft-border flex flex-col md:flex-row justify-between gap-4">
           <div className="relative max-w-sm w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <Input placeholder="Buscar por cliente o interés..." className="pl-10" />
           </div>
           <div className="flex gap-2">
              <Button variant="outline" className="text-[10px] font-bold uppercase tracking-widest gap-2">
                 <Clock size={16} /> Pendientes
              </Button>
              <Button variant="ghost" className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                 Cerrados
              </Button>
           </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold">Interesado</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold">Contacto</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold">Interés</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold text-center">Estado</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ADMIN_LEADS.map((lead) => (
              <TableRow key={lead.id} className="hover:bg-gray-50/50 transition-colors">
                <TableCell className="py-5">
                   <div className="flex flex-col">
                      <span className="font-semibold text-sm">{lead.name}</span>
                      <span className="text-[10px] text-gray-400 italic">Recibido hace {lead.id === '1' ? '2h' : '1d'}</span>
                   </div>
                </TableCell>
                <TableCell>
                   <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-xs text-ink font-medium">
                         <Phone size={12} className="text-gray-400" /> {lead.phone}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-gray-400 font-medium">
                         <Mail size={12} /> {lead.email}
                      </div>
                   </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="text-[9px] uppercase tracking-widest border-gold/20 text-gold bg-gold/5">
                    {lead.interest}
                  </Badge>
                </TableCell>
                <TableCell className="text-center">
                   <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-[10px] font-bold uppercase tracking-widest">
                      <div className={`w-1.5 h-1.5 rounded-full ${lead.status === 'Nuevo' ? 'bg-blue-500' : 'bg-green-500'}`} />
                      {lead.status}
                   </div>
                </TableCell>
                <TableCell className="text-right">
                   <div className="flex justify-end gap-2">
                       <Button variant="outline" size="sm" className="bg-[#25D366] text-white hover:bg-[#128C7E] border-none text-[9px] font-bold uppercase tracking-widest gap-2">
                          <MessageCircle size={14} fill="currentColor" /> WhatsApp
                       </Button>
                       <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400"><ExternalLink size={16} /></Button>
                   </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
