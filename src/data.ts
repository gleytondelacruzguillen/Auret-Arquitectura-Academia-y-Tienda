/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Lesson {
  title: string;
  duration: string;
}

export interface Module {
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  level: 'Básico' | 'Intermedio' | 'Avanzado';
  price: string;
  image: string;
  modules: string[];
  description: string;
  curriculum: Module[];
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: string;
  image: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
}

export const COURSES: Course[] = [
  {
    id: 'autocad',
    title: 'AutoCAD Básico',
    level: 'Básico',
    price: '$49.00',
    image: 'https://picsum.photos/seed/autocad/800/600',
    modules: ['Interfaz y comandos', 'Dibujo 2D', 'Capas y bloques', 'Impresión y layout'],
    description: 'Aprende las herramientas fundamentales para el dibujo técnico asistido por computadora. Desde la configuración inicial hasta la creación de planos profesionales.',
    curriculum: [
      {
        title: 'Módulo 1: Introducción e Interfaz',
        lessons: [
          { title: 'Instalación y Configuración Inicial', duration: '15:00' },
          { title: 'Navegación en el Entorno de Trabajo', duration: '12:00' },
          { title: 'Sistemas de Coordenadas', duration: '20:00' }
        ]
      },
      {
        title: 'Módulo 2: Herramientas de Dibujo 2D',
        lessons: [
          { title: 'Líneas, Círculos y Polígonos', duration: '25:00' },
          { title: 'Uso de Referencias a Objetos (Osnaps)', duration: '18:00' },
          { title: 'Comandos de Modificación', duration: '30:00' }
        ]
      }
    ]
  },
  {
    id: 'sketchup',
    title: 'SketchUp Básico',
    level: 'Básico',
    price: '$59.00',
    image: 'https://picsum.photos/seed/sketchup/800/600',
    modules: ['Modelado 3D', 'Materiales y texturas', 'Componentes dinámicos', 'Escenas y estilos'],
    description: 'Descubre la forma más intuitiva de modelar en 3D. Ideal para arquitectos e interioristas que buscan rapidez y calidad en sus presentaciones.',
    curriculum: [
      {
        title: 'Módulo 1: Fundamentos de Modelado',
        lessons: [
          { title: 'Ejes y Planos de Trabajo', duration: '10:00' },
          { title: 'Herramientas de Empuje/Tirada', duration: '22:00' },
          { title: 'Grupos vs Componentes', duration: '25:00' }
        ]
      },
      {
        title: 'Módulo 2: Representación y Estilo',
        lessons: [
          { title: 'Aplicación de Materiales', duration: '15:00' },
          { title: 'Creación de Escenas y Cortes', duration: '20:00' }
        ]
      }
    ]
  },
  {
    id: 'render',
    title: 'Render Básico (V-Ray/Lumion)',
    level: 'Básico',
    price: '$79.00',
    image: 'https://picsum.photos/seed/render/800/600',
    modules: ['Iluminación realista', 'Materiales PBR', 'Configuración de cámara', 'Post-producción'],
    description: 'Transforma tus modelos 3D en imágenes fotorrealistas de alto impacto. Aprende técnicas avanzadas de iluminación y texturizado profesional.',
    curriculum: [
      {
        title: 'Módulo 1: La Luz y la Cámara',
        lessons: [
          { title: 'Teoría de la Luz Natural', duration: '20:00' },
          { title: 'Configuración de Cámara Física', duration: '25:00' },
          { title: 'Uso de HDRI', duration: '18:00' }
        ]
      },
      {
        title: 'Módulo 2: Materiales Avanzados',
        lessons: [
          { title: 'Mapeado y Texturizado PBR', duration: '30:00' },
          { title: 'Post-procesado en V-Ray Frame Buffer', duration: '22:00' }
        ]
      }
    ]
  }
];

export const PROJECTS: Project[] = [
  { id: '1', title: 'Residencia Minimalista', category: 'Casa Moderna', image: 'https://picsum.photos/seed/arch1/800/1000' },
  { id: '2', title: 'Concept Store', category: 'Local Comercial', image: 'https://picsum.photos/seed/arch2/800/1000' },
  { id: '3', title: 'Loft Industrial', category: 'Interiorismo', image: 'https://picsum.photos/seed/arch3/800/1000' },
  { id: '4', title: 'Villa Mediterránea', category: 'Arquitectura Residencial', image: 'https://picsum.photos/seed/arch4/800/1000' },
];

export const PRODUCTS: Product[] = [
  { id: 'p1', title: 'Plantilla de Portafolio', description: 'Template editable en InDesign/Canva.', price: '$15.00', image: 'https://picsum.photos/seed/store1/400/400' },
  { id: 'p2', title: 'Pack Planos AutoCAD', description: 'Detalles constructivos escalables.', price: '$22.00', image: 'https://picsum.photos/seed/store2/400/400' },
  { id: 'p3', title: 'Modelos SketchUp', description: 'Mobiliario premium para renders.', price: '$18.00', image: 'https://picsum.photos/seed/store3/400/400' },
  { id: 'p4', title: 'Packs Estudiantes', description: 'Recursos esenciales para la carrera.', price: '$25.00', image: 'https://picsum.photos/seed/store4/400/400' },
];
