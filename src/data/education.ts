import type { EducationItem } from '@/types/education'

/**
 * La formación, de la más reciente a la más antigua.
 *
 * ✏️ EDITA: completa el nombre real de tu máster y añade titulaciones anteriores.
 */
export const education = [
  {
    id: 'master',
    degree: {
      es: 'Máster (en curso)',
      en: "Master's degree (in progress)",
    },
    description: {
      es: 'Programa de posgrado enfocado en desarrollo web moderno e inteligencia artificial: React, TypeScript, consumo de APIs, estado global y despliegue. Este portfolio es el proyecto final del módulo.',
      en: 'Postgraduate programme focused on modern web development and artificial intelligence: React, TypeScript, API consumption, global state and deployment. This portfolio is the module’s final project.',
    },
    period: '2026',
  },
  {
    id: 'formacion-continua',
    degree: {
      es: 'Formación continua en desarrollo web',
      en: 'Continuing education in web development',
    },
    description: {
      es: 'HTML, CSS, JavaScript, control de versiones con Git y GitHub, y despliegue en la nube. Aprendizaje aplicado en proyectos prácticos desplegados y publicados.',
      en: 'HTML, CSS, JavaScript, version control with Git and GitHub, and cloud deployment. Applied learning through hands-on, deployed projects.',
    },
    period: '2025 — 2026',
  },
] satisfies EducationItem[]
