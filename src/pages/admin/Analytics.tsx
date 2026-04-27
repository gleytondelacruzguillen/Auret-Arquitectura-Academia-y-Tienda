/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { REVENUE_DATA } from '../../data/adminMock';

const COLORS = ['#141414', '#C5A059', '#E5E7EB', '#6B7280'];

const PIE_DATA = [
  { name: 'Cursos', value: 400 },
  { name: 'Arquitectura', value: 300 },
  { name: 'Tienda', value: 300 },
  { name: 'Mentoría', value: 200 },
];

export const Analytics = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="serif text-4xl mb-2 italic">Analíticas Avanzadas</h1>
        <p className="text-gray-500 text-sm font-light">Análisis profundo del rendimiento de tu marca y conversiones.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <Card className="border-soft-border">
            <CardHeader>
               <CardTitle>Crecimiento de Audiencia</CardTitle>
               <CardDescription>Estudiantes registrados vs Usuarios activos por mes.</CardDescription>
            </CardHeader>
            <CardContent className="h-[350px]">
               <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={REVENUE_DATA}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                     <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                     <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                     <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: '1px solid #eee' }}
                     />
                     <Line type="monotone" dataKey="students" stroke="#141414" strokeWidth={3} dot={{ r: 4, fill: '#141414' }} activeDot={{ r: 6 }} />
                  </LineChart>
               </ResponsiveContainer>
            </CardContent>
         </Card>

         <Card className="border-soft-border">
            <CardHeader>
               <CardTitle>Distribución de Ingresos</CardTitle>
               <CardDescription>Porcentaje de ventas por unidad de negocio.</CardDescription>
            </CardHeader>
            <CardContent className="h-[350px] flex items-center justify-center">
               <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                     <Pie
                        data={PIE_DATA}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="value"
                     >
                        {PIE_DATA.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                     </Pie>
                     <Tooltip />
                  </PieChart>
               </ResponsiveContainer>
               <div className="grid grid-cols-2 gap-4 ml-8">
                  {PIE_DATA.map((item, i) => (
                    <div key={item.name} className="flex items-center gap-2">
                       <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                       <span className="text-xs font-medium text-gray-500 uppercase tracking-widest">{item.name}</span>
                    </div>
                  ))}
               </div>
            </CardContent>
         </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         {[
           { title: 'Tiempo Promedio/Curso', value: '4.5h', change: '+12%' },
           { title: 'CAC (Costo Adquisición)', value: '$12.4', change: '-4%' },
           { title: 'LTV (Valor de Alumno)', value: '$245', change: '+18%' },
         ].map((stat, i) => (
           <Card key={i} className="border-soft-border p-8">
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-2">{stat.title}</p>
              <div className="flex items-end gap-3">
                 <h4 className="text-3xl font-bold">{stat.value}</h4>
                 <span className={`text-[11px] font-bold ${stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                    {stat.change}
                 </span>
              </div>
           </Card>
         ))}
      </div>
    </div>
  );
};
