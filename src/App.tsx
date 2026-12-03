import { useEffect } from 'react'
import { EnvBadge } from '@/components/layout/EnvBadge'
import { Footer } from '@/components/layout/Footer'
import { Nav } from '@/components/layout/Nav'
import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'
import { Education } from '@/components/sections/Education'
import { Experience } from '@/components/sections/Experience'
import { Hero } from '@/components/sections/Hero'
import { Projects } from '@/components/sections/Projects'
import { Skills } from '@/components/sections/Skills'
import { translations } from '@/lib/i18n'
import { useUIStore } from '@/store/useUIStore'

export const NAME = 'Javier de Frutos'

export function App() {
  const theme = useUIStore((state) => state.theme)
  const language = useUIStore((state) => state.language)
  const t = translations[language]

  // El `<title>` vive en el DOM, fuera de React: sincronizarlo es un efecto.
  // Depende del idioma, así que se vuelve a ejecutar cuando este cambia.
  useEffect(() => {
    document.title = `${NAME} — ${t.headline}`
  }, [t.headline])

  // La clase del `<html>` es lo que activa los tokens del modo oscuro.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  // Y el idioma del documento, para los lectores de pantalla.
  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return (
    <>
      <Nav name={NAME} />

      <main>
        <Hero name={NAME} headline={t.headline} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>

      <Footer name={NAME} />

      <EnvBadge />
    </>
  )
}
