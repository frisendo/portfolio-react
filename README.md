# 🧑‍💻 Portfolio — Javier de Frutos

Portfolio personal interactivo construido con **React 19 + TypeScript + Vite**, evolución de mi primera landing page (IA Maker).

## ✅ Requisitos del proyecto

- Construido con **React y TypeScript** sin errores (`tsc -b` + ESLint limpios).
- **Navegación entre secciones sin recargar** la página (SPA con anclas y scroll suave).
- **Estado global con Zustand**: tema claro/oscuro e idioma (es/en), persistidos en `localStorage`.
- **Desplegado** en Netlify.

## 🛠️ Stack

| Herramienta | Uso |
|---|---|
| React 19 + TypeScript | UI y tipado estático |
| Vite | Dev server (HMR) y build |
| Tailwind CSS v4 | Sistema de diseño con tokens en `@theme` |
| shadcn/ui | Componentes base en `src/components/ui/` |
| Zustand | Estado global (tema + idioma) con `persist` |
| TanStack Query | Estado de servidor: los proyectos se cargan de `public/data/projects.json` |

## 🚀 Comandos

```bash
npm install
npm run dev        # desarrollo → http://localhost:5173
npm run build      # tsc -b && vite build
npm run lint       # ESLint
npm run preview    # sirve el build en local
```

## 📁 Estructura

```
src/
├── main.tsx            # punto de entrada (QueryClientProvider + StrictMode)
├── App.tsx             # composición de secciones + efectos globales
├── components/
│   ├── sections/       # Hero, About, Experience, Projects, Skills, Education, Contact
│   ├── projects/       # ProjectCard, ProjectGrid, ProjectDialog
│   ├── layout/         # Nav, Footer, ThemeToggle, LanguageSelect
│   └── ui/             # componentes base de shadcn (no se editan a mano)
├── hooks/useProjects.ts    # TanStack Query: fetch + caché + estados
├── store/useUIStore.ts     # Zustand: tema e idioma
├── data/               # contenido estable (skills, experiencia, formación)
├── lib/                # i18n (diccionario es/en), env, utils
└── types/              # tipos compartidos (Project, Skill, Job…)
```

Regla de dependencias: `sections → projects → ui → lib/utils`. Nunca al revés.

## ✏️ Personalización

| Qué | Dónde |
|---|---|
| Nombre | `src/App.tsx` (`NAME`) |
| Textos de interfaz (es/en) | `src/lib/i18n.ts` |
| Habilidades | `src/data/skills.ts` |
| Experiencia y formación | `src/data/experience.ts`, `src/data/education.ts` |
| Proyectos | `public/data/projects.json` (respeta el tipo `Project`) |
| Foto | `public/me.png` |

## 📦 Despliegue

Netlify: build `npm run build`, carpeta `dist`, redirección SPA en `public/_redirects`. CI con `tsc --noEmit` y ESLint en `.github/workflows/ci.yml`.
