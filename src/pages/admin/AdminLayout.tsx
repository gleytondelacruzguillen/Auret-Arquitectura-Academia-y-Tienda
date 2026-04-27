/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  GraduationCap, 
  Users, 
  Building2, 
  ShoppingBag, 
  MessageSquare, 
  LineChart, 
  User, 
  Settings,
  Bell,
  Search,
  Menu,
  X,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { ScrollArea } from '../../components/ui/scroll-area';
import { Separator } from '../../components/ui/separator';
import { Logo } from '../../components/Logo';

const MENU_ITEMS = [
  { icon: BarChart3, label: 'Resumen General', path: '/admin' },
  { icon: GraduationCap, label: 'Cursos', path: '/admin/cursos' },
  { icon: Users, label: 'Estudiantes', path: '/admin/estudiantes' },
  { icon: Building2, label: 'Proyectos Arq', path: '/admin/proyectos' },
  { icon: ShoppingBag, label: 'Tienda Digital', path: '/admin/tienda' },
  { icon: MessageSquare, label: 'Leads / Contactos', path: '/admin/leads' },
  { icon: LineChart, label: 'Analíticas', path: '/admin/analiticas' },
  { icon: User, label: 'Perfil', path: '/admin/perfil' },
  { icon: Settings, label: 'Configuración', path: '/admin/configuracion' },
];

export const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
  const location = useLocation();

  return (
    <div className="flex h-screen bg-[#F9FAFB] text-ink overflow-hidden font-sans">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } bg-white border-r border-soft-border transition-all duration-300 flex flex-col z-50`}
      >
        <div className="p-6 flex items-center justify-between">
          {isSidebarOpen && (
            <Link to="/" className="flex items-center gap-2">
              <Logo className="h-10 w-auto" />
              <span className="text-[10px] bg-gold/10 text-gold px-2 py-0.5 rounded font-bold uppercase tracking-widest">Admin</span>
            </Link>
          )}
          {!isSidebarOpen && (
             <Logo className="h-8 w-auto mx-auto" />
          )}
        </div>

        <ScrollArea className="flex-1 px-3">
          <nav className="space-y-1 py-4">
            {MENU_ITEMS.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group ${
                    isActive 
                      ? 'bg-ink text-white font-medium' 
                      : 'text-gray-500 hover:bg-gray-100 hover:text-ink'
                  }`}
                >
                  <item.icon size={20} className={isActive ? 'text-gold' : 'group-hover:text-gold'} />
                  {isSidebarOpen && (
                    <span className="text-sm truncate">{item.label}</span>
                  )}
                  {!isSidebarOpen && isActive && (
                    <div className="absolute left-16 w-1 h-6 bg-gold rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>
        </ScrollArea>

        <div className="p-4 border-t border-soft-border">
          <Button 
            variant="ghost" 
            className={`w-full justify-start gap-3 text-gray-500 hover:text-red-500 ${!isSidebarOpen && 'px-2'}`}
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            {isSidebarOpen && <span>Contraer Menú</span>}
          </Button>
          <Separator className="my-4" />
          <div className={`flex items-center ${isSidebarOpen ? 'gap-3' : 'justify-center'}`}>
            <Avatar className="h-9 w-9 border border-soft-border">
              <AvatarImage src="/src/alendy-portrait-sm.jpg" />
              <AvatarFallback>AU</AvatarFallback>
            </Avatar>
            {isSidebarOpen && (
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-semibold truncate">Alendy Ureña</span>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest">Master Admin</span>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-soft-border flex items-center justify-between px-8 z-40">
           <div className="flex items-center gap-4 flex-1">
              <div className="relative max-w-md w-full">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                 <input 
                  type="text" 
                  placeholder="Buscar estudiantes, proyectos..." 
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-transparent rounded-lg text-sm focus:bg-white focus:border-soft-border transition-all outline-none"
                 />
              </div>
           </div>

           <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-400 hover:text-ink transition-colors">
                 <Bell size={20} />
                 <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-gold rounded-full border-2 border-white" />
              </button>
              <div className="w-px h-6 bg-soft-border" />
              <Button variant="ghost" size="sm" className="text-[10px] font-bold uppercase tracking-widest gap-2">
                 Ver Sitio Web <ChevronRight size={14} />
              </Button>
           </div>
        </header>

        {/* Page Content */}
        <ScrollArea className="flex-1">
          <div className="p-8 max-w-7xl mx-auto">
             <Outlet />
          </div>
        </ScrollArea>
      </main>
    </div>
  );
};
