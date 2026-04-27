/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Plus, 
  Search, 
  Package, 
  BarChart, 
  MoreVertical,
  ExternalLink,
  Edit,
  Trash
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
import { ADMIN_STORE_PRODUCTS } from '../../data/adminMock';
import { Badge } from '../../components/ui/badge';
import { Separator } from '../../components/ui/separator';

export const Store = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="serif text-4xl mb-2 italic">Tienda Digital</h1>
          <p className="text-gray-500 text-sm font-light">Gestiona tus productos digitales y monitorea las descargas.</p>
        </div>
        <Button className="bg-ink text-white gap-2 font-bold uppercase tracking-widest text-[10px] px-6">
           <Plus size={16} /> Subir Producto
        </Button>
      </div>

      {/* Overview Cards for Store */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {[
           { label: 'Productos Totales', value: '24', icon: Package },
           { label: 'Ventas Totales', value: '1,432', icon: BarChart },
           { label: 'Ingresos Store', value: '$8,245', icon: BarChart },
         ].map((item, i) => (
           <div key={i} className="bg-white border border-soft-border p-6 rounded-xl flex items-center justify-between shadow-sm">
              <div>
                 <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">{item.label}</p>
                 <h4 className="text-2xl font-bold">{item.value}</h4>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg text-gold">
                 <item.icon size={20} />
              </div>
           </div>
         ))}
      </div>

      <div className="bg-white border border-soft-border rounded-xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-soft-border flex flex-col md:flex-row justify-between gap-4">
           <div className="relative max-w-sm w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <Input placeholder="Buscar por producto..." className="pl-10 bg-gray-50 border-transparent focus:bg-white" />
           </div>
           <div className="flex gap-2">
              <Button variant="outline" size="sm" className="text-[10px] font-bold uppercase tracking-widest">Todos</Button>
              <Button variant="ghost" size="sm" className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Assets 3D</Button>
              <Button variant="ghost" size="sm" className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Packs</Button>
           </div>
        </div>
        <Table>
          <TableHeader className="bg-gray-50/20">
            <TableRow>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold">Producto</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold text-center">Categoría</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold">Precio</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold text-center">Ventas</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold text-center">Estado</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest font-bold text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ADMIN_STORE_PRODUCTS.map((product) => (
              <TableRow key={product.id} className="hover:bg-gray-50/50 transition-colors">
                <TableCell className="py-4">
                  <div className="flex items-center gap-3">
                     <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center text-gray-300">
                        <Package size={20} />
                     </div>
                     <span className="font-semibold text-sm">{product.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-center">
                  <Badge variant="secondary" className="bg-gray-100 text-gray-500 font-bold text-[9px] uppercase tracking-widest px-2">
                    {product.category}
                  </Badge>
                </TableCell>
                <TableCell className="font-mono text-sm">{product.price}</TableCell>
                <TableCell className="text-center font-mono text-sm">{product.sales}</TableCell>
                <TableCell className="text-center">
                   <Badge className="bg-green-500/10 text-green-600 border-none text-[9px] font-bold">ACTIVO</Badge>
                </TableCell>
                <TableCell className="text-right">
                   <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400"><Edit size={14} /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400"><Trash size={14} /></Button>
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
