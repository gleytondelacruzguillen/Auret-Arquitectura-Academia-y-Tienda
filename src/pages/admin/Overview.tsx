/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Users, 
  MessageSquare, 
  Package, 
  ExternalLink,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  BarChart,
  Bar
} from 'recharts';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardDescription 
} from '../../components/ui/card';
import { ADMIN_STATS, REVENUE_DATA, LEADS_DATA, RECENT_ACTIVITIES } from '../../data/adminMock';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Separator } from '../../components/ui/separator';
import { ScrollArea } from '../../components/ui/scroll-area';

const StatCard = ({ title, value, icon: Icon, trend, trendValue }: any) => (
  <Card className="border-soft-border shadow-sm hover:shadow-md transition-shadow">
    <CardContent className="p-6">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-gray-50 rounded-lg">
          <Icon className="text-gold" size={20} />
        </div>
        <div className={`flex items-center gap-1 text-[10px] font-bold ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
          {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {trendValue}
        </div>
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">{title}</p>
        <h3 className="text-2xl font-bold">{value}</h3>
      </div>
    </CardContent>
  </Card>
);

export const Overview = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="serif text-4xl mb-2 italic">Resumen General</h1>
          <p className="text-gray-500 text-sm font-light">Bienvenida de nuevo, Alendy. Este es el estado de Auret hoy.</p>
        </div>
        <div className="flex gap-3">
           <Button variant="outline" size="sm" className="text-[10px] font-bold uppercase tracking-widest">Descargar Reporte</Button>
           <Button variant="default" size="sm" className="bg-ink text-white text-[10px] font-bold uppercase tracking-widest border border-ink hover:bg-white hover:text-ink">Exportar Datos</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Ventas del Mes" value={ADMIN_STATS.monthlyRevenue} icon={DollarSign} trend="up" trendValue="+12.5%" />
        <StatCard title="Nuevos Estudiantes" value={ADMIN_STATS.newStudents} icon={Users} trend="up" trendValue="+8.2%" />
        <StatCard title="Leads Activos" value={ADMIN_STATS.newLeads} icon={MessageSquare} trend="down" trendValue="-2.4%" />
        <StatCard title="Proyectos" value={ADMIN_STATS.activeProjects} icon={TrendingUp} trend="up" trendValue="+1" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Chart */}
        <Card className="lg:col-span-8 border-soft-border shadow-sm">
          <CardHeader>
            <CardTitle>Rendimiento Mensual</CardTitle>
            <CardDescription>Visualización de ventas y suscripciones de los últimos 6 meses.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C5A059" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#C5A059" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9CA3AF' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9CA3AF' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} 
                  itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="sales" stroke="#C5A059" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Activity Feed */}
        <Card className="lg:col-span-4 border-soft-border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Actividad Reciente</CardTitle>
              <CardDescription>Últimos eventos en el ecosistema.</CardDescription>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400">
               <ExternalLink size={16} />
            </Button>
          </CardHeader>
          <CardContent className="px-0">
            <ScrollArea className="h-[320px] px-6">
              <div className="space-y-6">
                {RECENT_ACTIVITIES.map((activity) => (
                  <div key={activity.id} className="flex gap-4 group">
                    <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${
                      activity.type === 'compra' ? 'bg-green-500' : 
                      activity.type === 'inscripcion' ? 'bg-gold' : 'bg-blue-500'
                    }`} />
                    <div className="min-w-0">
                      <p className="text-sm font-medium leading-tight">
                        {activity.user} <span className="font-light text-gray-400">
                          {activity.type === 'compra' ? 'compró' : 
                           activity.type === 'inscripcion' ? 'se inscribió en' : 'solicitó'}
                        </span> {activity.item}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{activity.date}</span>
                        {activity.amount && (
                          <>
                             <Separator orientation="vertical" className="h-3" />
                             <span className="text-[10px] text-gold font-bold">{activity.amount}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <div className="px-6 pt-6 mt-4 border-t border-soft-border">
               <Button variant="outline" className="w-full text-[10px] font-bold uppercase tracking-widest">Ver Todo el Historial</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <Card className="border-soft-border">
            <CardHeader>
               <CardTitle>Captación de Leads</CardTitle>
               <CardDescription>Nuevos interesados por día de la semana.</CardDescription>
            </CardHeader>
            <CardContent className="h-[250px]">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={LEADS_DATA}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                     <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9CA3AF' }} />
                     <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9CA3AF' }} />
                     <Tooltip cursor={{ fill: '#F9FAFB' }} />
                     <Bar dataKey="count" fill="#141414" radius={[4, 4, 0, 0]} barSize={30} />
                  </BarChart>
               </ResponsiveContainer>
            </CardContent>
         </Card>

         <Card className="border-soft-border flex flex-col items-center justify-center text-center p-12 bg-gold/5 border-dashed border-gold/30">
            <div className="p-4 bg-gold rounded-full text-white mb-6">
               <TrendingUp size={32} />
            </div>
            <h3 className="serif text-2xl italic mb-4">Meta Mensual: 85%</h3>
            <p className="text-gray-500 font-light text-sm max-w-xs mb-8">
               Faltan aproximadamente $1,800 para alcanzar el objetivo de ventas de este mes.
            </p>
            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden mb-8">
               <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '85%' }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-gold"
               />
            </div>
            <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-white uppercase tracking-widest text-[10px] font-bold px-8">Optimizar Pauta</Button>
         </Card>
      </div>
    </div>
  );
};
