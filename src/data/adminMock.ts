/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const ADMIN_STATS = {
  monthlyRevenue: "$12,450",
  newStudents: 48,
  newLeads: 12,
  activeProjects: 8,
  productsSold: 85,
  webVisits: "4.2k",
};

export const REVENUE_DATA = [
  { month: 'Ene', sales: 4000, students: 2400 },
  { month: 'Feb', sales: 3000, students: 1398 },
  { month: 'Mar', sales: 2000, students: 9800 },
  { month: 'Abr', sales: 2780, students: 3908 },
  { month: 'May', sales: 1890, students: 4800 },
  { month: 'Jun', sales: 2390, students: 3800 },
  { month: 'Jul', sales: 3490, students: 4300 },
];

export const LEADS_DATA = [
  { day: 'Lun', count: 4 },
  { day: 'Mar', count: 3 },
  { day: 'Mie', count: 6 },
  { day: 'Jue', count: 8 },
  { day: 'Vie', count: 5 },
  { day: 'Sab', count: 2 },
  { day: 'Dom', count: 1 },
];

export const RECENT_ACTIVITIES = [
  { id: 1, type: 'compra', user: 'Juan Pérez', item: 'Pack Texturas Pro', date: 'Hace 2 horas', amount: '$45' },
  { id: 2, type: 'inscripcion', user: 'Maria García', item: 'Masterclass V-Ray', date: 'Hace 5 horas' },
  { id: 3, type: 'lead', user: 'Carlos Ruiz', item: 'Consulta Residencial', date: 'Hace 8 horas' },
  { id: 4, type: 'compra', user: 'Elena Sanz', item: 'Plantilla Portfolio', date: 'Ayer', amount: '$29' },
];

export const ADMIN_COURSES = [
  { id: '1', title: 'Masterclass V-Ray 6', price: '$199', students: 145, status: 'Activo', date: '2023-11-20' },
  { id: '2', title: 'Revit para Arquitectos', price: '$249', students: 89, status: 'Activo', date: '2023-12-05' },
  { id: '3', title: 'Diseño Minimalista', price: '$129', students: 56, status: 'Borrador', date: '2024-01-10' },
];

export const ADMIN_STUDENTS = [
  { id: '1', name: 'Ana Martínez', email: 'ana@example.com', course: 'V-Ray 6', date: '2024-02-15', progress: 75 },
  { id: '2', name: 'Roberto Lima', email: 'roberto@example.com', course: 'Revit', date: '2024-02-10', progress: 40 },
  { id: '3', name: 'Lucía Ferrán', email: 'lucia@example.com', course: 'V-Ray 6', date: '2024-02-01', progress: 100 },
  { id: '4', name: 'Diego Torres', email: 'diego@example.com', course: 'Revit', date: '2024-01-28', progress: 10 },
];

export const ADMIN_PROJECTS = [
  { id: '1', client: 'Familia Rodriguez', type: 'Residencial', status: 'Construcción', budget: '$45,000', startDate: '2023-09-15' },
  { id: '2', client: 'Oficinas TechHub', type: 'Comercial', status: 'Diseño', budget: '$120,000', startDate: '2024-01-20' },
  { id: '3', client: 'Apartamento M3', type: 'Remodelación', status: 'Consulta', budget: '$12,000', startDate: '2024-02-12' },
  { id: '4', client: 'Villa del Sol', type: 'Residencial', status: 'Entregado', budget: '$85,000', startDate: '2023-06-10' },
];

export const ADMIN_STORE_PRODUCTS = [
  { id: '1', name: 'Pack Texturas Pro', category: 'Materiales', price: '$45', sales: 124, status: 'Activo' },
  { id: '2', name: 'Planos Casa Modular', category: 'Planos', price: '$150', sales: 12, status: 'Activo' },
  { id: '3', name: 'Bloques SketchUp', category: 'Modelos 3D', price: '$15', sales: 342, status: 'Activo' },
];

export const ADMIN_LEADS = [
  { id: '1', name: 'Marcos Peña', phone: '+1 809 555 0123', email: 'marcos@arch.com', interest: 'Arquitectura', status: 'Nuevo' },
  { id: '2', name: 'Sara Miller', phone: '+1 829 555 4567', email: 'sara@school.com', interest: 'Curso Revit', status: 'Contactado' },
  { id: '3', name: 'Jorge Castro', phone: '+1 809 555 9900', email: 'jorge@build.com', interest: 'Tienda (Planos)', status: 'Cerrado' },
];
