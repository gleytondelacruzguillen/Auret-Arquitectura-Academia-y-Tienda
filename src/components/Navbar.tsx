/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './Logo';

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Inicio', path: '/' },
    { name: 'Academia', path: '/academia' },
    { name: 'Arquitectura', path: '/arquitectura' },
    { name: 'Tienda', path: '/tienda' },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-white border-b border-soft-border py-4 md:py-6">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center group">
            <Logo className="h-16 md:h-24 w-auto transition-transform group-hover:scale-105" />
          </Link>
          
          <div className="hidden md:flex items-center space-x-10 uppercase text-[10px] font-bold tracking-[0.2em]">
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.path}
                className={`transition-opacity hover:opacity-50 ${location.pathname === item.path ? 'text-gold' : ''}`}
              >
                {item.name}
              </Link>
            ))}
            <Link 
               to="/contacto"
               className="px-6 py-2 border border-ink hover:bg-ink hover:text-white transition-all ml-4"
            >
              Contacto
            </Link>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white flex flex-col justify-center items-center space-y-10 p-6"
          >
            {navItems.concat([{ name: 'Contacto', path: '/contacto' }]).map((item) => (
              <Link 
                key={item.name} 
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className="serif text-5xl hover:text-gold transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
