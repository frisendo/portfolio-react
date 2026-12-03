import { useState } from 'react'
import { CheckIcon, CopyIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EMAIL, LINKEDIN_URL, translations } from '@/lib/i18n'
import { useUIStore } from '@/store/useUIStore'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

interface HeroProps {
  name: string
  headline: string
}

export function Hero({ name, headline }: HeroProps) {
  // El nombre y el titular bajan por props; el idioma se lee del estado global.
  const language = useUIStore((state) => state.language)
  const t = translations[language]

  // Que el correo esté copiado es estado de un solo componente: `useState`.
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    await navigator.clipboard.writeText(EMAIL)
    setCopied(true)
    // Volver al estado inicial es cosmético: si el componente desaparece antes,
    // el temporizador se queda huérfano pero no toca nada roto.
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section
      id="inicio"
      className="flex min-h-dvh items-center px-6 pt-24 pb-20 sm:px-10"
    >
      <div className="mx-auto flex w-full max-w-5xl items-center gap-7">
        {/* Regla superior: la marca de apertura del sistema de diseño */}
        <div className="mx-auto flex w-full flex-col gap-7">
          <div className="h-2 w-40 bg-red" />
          <p className="flex items-center gap-3 font-mono text-sm tracking-[0.2em] text-red uppercase">
            <span aria-hidden="true" className="size-2.5 bg-red" />
            {t.kicker}
          </p>
          <h1 className="text-5xl leading-none tracking-tight sm:text-7xl">
            {name}
          </h1>
          <Avatar className="size-24">
            <AvatarImage src="/me.png" alt={`Foto de ${name}`} />
            <AvatarFallback>JF</AvatarFallback>
          </Avatar>
          <p className="max-w-xl text-lg text-ink-soft sm:text-xl">
            {headline}
          </p>
          <div className="flex flex-wrap w-fit items-center gap-x-6 gap-y-3 border-y border-rule py-4 font-mono text-xs tracking-[0.12em] uppercase">
            <span className="text-ink-soft">{t.heroLocation}</span>

            <Button
              variant="ghost"
              onClick={copyEmail}
              aria-label={t.heroCopyEmail}
              className="h-auto gap-2 px-0 font-mono text-xs tracking-[0.12em] normal-case hover:bg-transparent hover:text-red"
            >
              {copied ? (
                <CheckIcon aria-hidden="true" className="size-3.5" />
              ) : (
                <CopyIcon aria-hidden="true" className="size-3.5" />
              )}
              {/* El aviso de copiado sustituye al correo: un solo sitio que mirar,
                y `role="status"` hace que el lector de pantalla lo anuncie. */}
              <span role="status">{copied ? t.heroCopied : EMAIL}</span>
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#proyectos"
              className="inline-flex items-center gap-3 border-2 border-red bg-red px-6 py-3 font-mono text-sm text-paper-2 shadow-hard-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-blue"
            >
              {t.heroCta}
              <span aria-hidden="true">→</span>
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 border-2 border-ink px-6 py-3 font-mono text-sm text-ink transition-colors hover:bg-ink hover:text-paper focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-blue"
            >
              {t.heroCvCta}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="border-4 border-red w-3/4">
          <img src="/me.png" alt={`Foto de ${name}`} width={1000} height={1000} />
        </div>
      </div>
    </section>
  )
}
