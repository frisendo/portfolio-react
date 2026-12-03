import type { ProjectStatus } from '@/types/project'
import type { SkillCategory, SkillLevel } from '@/types/skill'

export type Language = 'es' | 'en'

/** Todo el texto visible de la interfaz. El contenido del portfolio va en los datos. */
export interface Translation {
  // Hero
  kicker: string
  headline: string
  heroLocation: string
  heroCopyEmail: string
  heroCopied: string
  heroCta: string
  heroCvCta: string

  // Sobre mí
  aboutKicker: string
  aboutTitle: string
  /** Dos párrafos: el componente los recorre, no los concatena. */
  aboutParagraphs: string[]
  /** Las etiquetas de la ficha de datos que acompaña al texto. */
  aboutFacts: Record<'location' | 'status' | 'email' | 'focus', string>
  aboutFocus: string

  // Experiencia
  experienceKicker: string
  experienceTitle: string
  /** La etiqueta del puesto sin fecha de salida. */
  present: string

  // Habilidades
  skillsKicker: string
  skillsTitle: string

  // Proyectos
  projectsKicker: string
  projectsTitle: string
  filterLabel: string
  allTech: string
  projectsCounter: (visible: number, total: number) => string
  projectsLoading: string
  projectsErrorKicker: string
  projectsError: string
  projectsEmpty: string
  retry: string

  // Detalle de proyecto
  projectDetail: string
  projectRole: string
  projectThesis: string
  projectStack: string
  projectStackHint: string
  projectFeatures: string
  projectArchitecture: string
  projectLearnings: string
  projectRepo: string
  projectLive: string

  // Formación
  educationKicker: string
  educationTitle: string

  // Contacto
  contactKicker: string
  contactTitle: string
  contactIntro: string
  formName: string
  formEmail: string
  formMessage: string
  formSend: string
  formSending: string
  formSuccess: string
  formError: string
  formErrors: Record<'name' | 'email' | 'message', string>

  // Interfaz
  themeSwitchTo: string
  themeTooltip: string
  languageLabel: string
  nav: Record<
    | 'home'
    | 'about'
    | 'experience'
    | 'projects'
    | 'skills'
    | 'education'
    | 'contact',
    string
  >
  navMenu: string
  navMenuTitle: string
  close: string
  footerRights: string
  footerBuiltWith: string

  // Vocabulario de los datos
  categories: Record<SkillCategory, string>
  levels: Record<SkillLevel, string>
  statuses: Record<ProjectStatus, string>
}

export const translations: Record<Language, Translation> = {
  es: {
    kicker: 'Disponible para proyectos',
    headline: 'Desarrollador · Entusiasta de la Inteligencia Artificial',
    heroLocation: 'Madrid, España',
    heroCopyEmail: 'Copiar el correo',
    heroCopied: '¡Copiado!',
    heroCta: 'Ver proyectos',
    heroCvCta: 'Mi LinkedIn',

    aboutKicker: 'Quién soy',
    aboutTitle: 'Sobre mí',
    aboutParagraphs: [
      'Soy un profesional apasionado por la tecnología y la Inteligencia Artificial. Me formo de manera continua y disfruto creando soluciones sencillas para problemas reales.',
      'Este portfolio es la evolución natural de mi primera landing page: ahora construido con React, TypeScript y estado global, aplicando en la práctica lo aprendido en el máster.',
    ],
    aboutFacts: {
      location: 'Ubicación',
      status: 'Estado',
      email: 'Correo',
      focus: 'Foco',
    },
    aboutFocus: 'Desarrollo web e Inteligencia Artificial',

    experienceKicker: 'Dónde he trabajado',
    experienceTitle: 'Experiencia',
    present: 'Presente',

    skillsKicker: 'Lo que sé hacer',
    skillsTitle: 'Habilidades',

    projectsKicker: 'Lo que he construido',
    projectsTitle: 'Proyectos',
    filterLabel: 'Filtrar por tecnología',
    allTech: 'Todas',
    projectsCounter: (visible, total) => `${visible} de ${total} proyectos`,
    projectsLoading: 'Cargando proyectos',
    projectsErrorKicker: 'No se han podido cargar',
    projectsError:
      'Los proyectos no han llegado. Puede ser la conexión o el propio archivo de datos.',
    projectsEmpty: 'Ningún proyecto usa esa tecnología.',
    retry: 'Reintentar',

    projectDetail: 'Caso de estudio',
    projectRole: 'Rol',
    projectThesis: 'Tesis',
    projectStack: 'Stack técnico',
    projectStackHint: 'Cada tecnología, con la razón por la que está ahí.',
    projectFeatures: 'Características clave',
    projectArchitecture: 'Arquitectura',
    projectLearnings: 'Aprendizajes',
    projectRepo: 'Ver el código',
    projectLive: 'Ver en producción',

    educationKicker: 'Dónde he estudiado',
    educationTitle: 'Formación',

    contactKicker: 'Hablemos',
    contactTitle: '¿Trabajamos juntos?',
    contactIntro:
      'Si tienes un proyecto en mente o simplemente quieres charlar sobre tecnología, estaré encantado de escucharte.',
    formName: 'Nombre',
    formEmail: 'Email',
    formMessage: 'Mensaje',
    formSend: 'Enviar mensaje',
    formSending: 'Enviando…',
    formSuccess: 'Mensaje enviado. Te respondo en un par de días.',
    formError:
      'No se ha podido enviar el mensaje. Inténtalo otra vez o escríbeme al correo.',
    formErrors: {
      name: 'Escribe tu nombre.',
      email: 'Ese correo no parece válido.',
      message: 'Cuéntame algo más: al menos diez caracteres.',
    },

    themeSwitchTo: 'Oscuro',
    themeTooltip: 'Cambia entre papel claro y papel oscuro',
    languageLabel: 'Idioma',
    nav: {
      home: 'Inicio',
      about: 'Sobre mí',
      experience: 'Experiencia',
      projects: 'Proyectos',
      skills: 'Habilidades',
      education: 'Formación',
      contact: 'Contacto',
    },
    navMenu: 'Abrir el menú',
    navMenuTitle: 'Secciones',
    close: 'Cerrar',
    footerRights: 'Todos los derechos reservados',
    footerBuiltWith: 'Construido con React, TypeScript y Tailwind CSS',

    categories: {
      frontend: 'Frontend',
      backend: 'Backend',
      ai: 'IA',
    },
    levels: {
      basico: 'Básico',
      intermedio: 'Intermedio',
      avanzado: 'Avanzado',
    },
    statuses: {
      live: 'En producción',
      beta: 'En beta',
      archived: 'Archivado',
      wip: 'En curso',
    },
  },
  en: {
    kicker: 'Available for projects',
    headline: 'Developer · AI enthusiast',
    heroLocation: 'Madrid, Spain',
    heroCopyEmail: 'Copy email address',
    heroCopied: 'Copied!',
    heroCta: 'See projects',
    heroCvCta: 'My LinkedIn',

    aboutKicker: 'Who I am',
    aboutTitle: 'About me',
    aboutParagraphs: [
      'I am a professional passionate about technology and Artificial Intelligence. I keep learning continuously and enjoy building simple solutions to real problems.',
      'This portfolio is the natural evolution of my first landing page: now built with React, TypeScript and global state, putting into practice what I am learning in my master’s degree.',
    ],
    aboutFacts: {
      location: 'Location',
      status: 'Status',
      email: 'Email',
      focus: 'Focus',
    },
    aboutFocus: 'Web development and Artificial Intelligence',

    experienceKicker: 'Where I have worked',
    experienceTitle: 'Experience',
    present: 'Present',

    skillsKicker: 'What I can do',
    skillsTitle: 'Skills',

    projectsKicker: 'What I have built',
    projectsTitle: 'Projects',
    filterLabel: 'Filter by technology',
    allTech: 'All',
    projectsCounter: (visible, total) => `${visible} of ${total} projects`,
    projectsLoading: 'Loading projects',
    projectsErrorKicker: 'Could not load',
    projectsError:
      'The projects did not arrive. It may be the connection or the data file itself.',
    projectsEmpty: 'No project uses that technology.',
    retry: 'Retry',

    projectDetail: 'Case study',
    projectRole: 'Role',
    projectThesis: 'Thesis',
    projectStack: 'Tech stack',
    projectStackHint: 'Every technology, and why it is there.',
    projectFeatures: 'Key features',
    projectArchitecture: 'Architecture',
    projectLearnings: 'What I learned',
    projectRepo: 'View the code',
    projectLive: 'View it live',

    educationKicker: 'Where I studied',
    educationTitle: 'Education',

    contactKicker: 'Get in touch',
    contactTitle: 'Shall we work together?',
    contactIntro:
      'If you have a project in mind, or you just want to talk about technology, I would be glad to hear from you.',
    formName: 'Name',
    formEmail: 'Email',
    formMessage: 'Message',
    formSend: 'Send message',
    formSending: 'Sending…',
    formSuccess: 'Message sent. I will get back to you in a couple of days.',
    formError:
      'The message could not be sent. Try again or write to me by email.',
    formErrors: {
      name: 'Please write your name.',
      email: 'That email does not look valid.',
      message: 'Tell me a bit more: at least ten characters.',
    },

    themeSwitchTo: 'Dark',
    themeTooltip: 'Switch between light and dark paper',
    languageLabel: 'Language',
    nav: {
      home: 'Home',
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      education: 'Education',
      contact: 'Contact',
    },
    navMenu: 'Open the menu',
    navMenuTitle: 'Sections',
    close: 'Close',
    footerRights: 'All rights reserved',
    footerBuiltWith: 'Built with React, TypeScript and Tailwind CSS',

    categories: {
      frontend: 'Frontend',
      backend: 'Backend',
      ai: 'AI',
    },
    levels: {
      basico: 'Basic',
      intermedio: 'Intermediate',
      avanzado: 'Advanced',
    },
    statuses: {
      live: 'Live',
      beta: 'In beta',
      archived: 'Archived',
      wip: 'In progress',
    },
  },
}

/** El texto del botón de tema es el modo al que se va a cambiar. */
export const THEME_LABELS: Record<Language, { light: string; dark: string }> = {
  es: { light: 'Claro', dark: 'Oscuro' },
  en: { light: 'Light', dark: 'Dark' },
}

/** El correo de contacto. Lo usan el hero y el pie. */
export const EMAIL = 'frisendo@gmail.com'

/** Enlaces sociales que usan el hero y el pie. */
export const LINKEDIN_URL =
  'https://www.linkedin.com/in/javier-de-frutos-torrijos-75468411/'
export const GITHUB_URL = 'https://github.com/frisendo'
