/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Academy } from './pages/Academy';
import { Architecture } from './pages/Architecture';
import { Store } from './pages/Store';
import { Contact } from './pages/Contact';
import { ProjectDetail } from './pages/ProjectDetail';
import { CourseDetail } from './pages/CourseDetail';

// Admin Imports
import { AdminLayout } from './pages/admin/AdminLayout';
import { Overview } from './pages/admin/Overview';
import { Courses } from './pages/admin/Courses';
import { Students } from './pages/admin/Students';
import { Projects } from './pages/admin/Projects';
import { Store as AdminStore } from './pages/admin/Store';
import { Leads } from './pages/admin/Leads';
import { Analytics } from './pages/admin/Analytics';
import { Profile } from './pages/admin/Profile';
import { Settings } from './pages/admin/Settings';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="relative min-h-screen flex flex-col">
        <Navbar />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/academia" element={<Academy />} />
            <Route path="/arquitectura" element={<Architecture />} />
            <Route path="/tienda" element={<Store />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="/proyecto/:id" element={<ProjectDetail />} />
            <Route path="/curso/:id" element={<CourseDetail />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Overview />} />
              <Route path="cursos" element={<Courses />} />
              <Route path="estudiantes" element={<Students />} />
              <Route path="proyectos" element={<Projects />} />
              <Route path="tienda" element={<AdminStore />} />
              <Route path="leads" element={<Leads />} />
              <Route path="analiticas" element={<Analytics />} />
              <Route path="perfil" element={<Profile />} />
              <Route path="configuracion" element={<Settings />} />
            </Route>
          </Routes>
        </main>

        <Footer />

        {/* global elements */}
        <button className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95 flex items-center justify-center">
          <MessageCircle size={24} fill="currentColor" />
        </button>
      </div>
    </Router>
  );
}


