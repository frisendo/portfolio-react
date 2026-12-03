import type { Job } from '@/types/experience'

/**
 * La trayectoria, del puesto actual al más antiguo.
 *
 * ✏️ EDITA: ajusta puesto, empresa y fechas a tu experiencia real.
 * Si `to` se omite, la sección muestra la etiqueta «Presente».
 *
 * Anotación `: Job[]` y no `satisfies Job[]`: el componente `Experience` lee
 * las props opcionales (`to`, `companyUrl`) de cada puesto. `satisfies`
 * conservaría el tipo literal de cada elemento —un único puesto sin `to` no
 * tendría esa propiedad y el acceso fallaría al compilar—; la anotación
 * garantiza que el array es un `Job[]` completo, con sus opcionales.
 */
export const jobs: Job[] = [
  {
    id: 'babel',
    role: {
      es: 'Ingeniería de pruebas y automatización',
      en: 'Test & automation engineering',
    },
    company: 'BABEL',
    from: '2023',
    description: {
      es: 'Diseño y automatización de pruebas de servicios con JMeter, verificación funcional de APIs e integración en pipelines de integración continua. En paralelo, formación continua en desarrollo web e inteligencia artificial, aplicada en proyectos prácticos como los de este portfolio.',
      en: 'Design and automation of service tests with JMeter, functional API verification and integration into continuous integration pipelines. In parallel, continuous training in web development and artificial intelligence, applied to hands-on projects like the ones in this portfolio.',
    },
  },
]
