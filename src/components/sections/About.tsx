import { EMAIL, translations } from '@/lib/i18n'
import { useUIStore } from '@/store/useUIStore'

export function About() {
  const language = useUIStore((state) => state.language)
  const t = translations[language]

  /** La ficha de datos: etiqueta monoespaciada arriba, valor debajo. */
  const facts = [
    { label: t.aboutFacts.location, value: t.heroLocation },
    { label: t.aboutFacts.focus, value: t.aboutFocus },
    { label: t.aboutFacts.status, value: t.kicker, highlight: true },
    { label: t.aboutFacts.email, value: EMAIL, href: `mailto:${EMAIL}` },
  ]

  return (
    <section id="sobre-mi" className="px-6 py-20 sm:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <header className="flex flex-col gap-3 border-b-3 border-ink pb-5">
          <p className="font-mono text-sm tracking-[0.2em] text-red uppercase">
            {t.aboutKicker}
          </p>
          <h2 className="text-4xl tracking-tight sm:text-5xl">{t.aboutTitle}</h2>
        </header>

        <div className="grid gap-7 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-6">
            {/* El primer párrafo resume el perfil: va destacado con el borde
                izquierdo del callout del sistema. */}
            <p className="border-l-8 border-red pl-6 font-serif text-2xl leading-snug font-bold text-ink sm:text-3xl">
              {t.aboutParagraphs[0]}
            </p>

            {t.aboutParagraphs.slice(1).map((paragraph) => (
              <p
                key={paragraph}
                className="text-lg leading-relaxed text-ink-soft"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="flex flex-col gap-4 border-2 border-ink bg-paper-2 p-7 shadow-hard">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-col gap-1 border-b border-rule pb-3 last:border-b-0 last:pb-0"
              >
                <dt className="font-mono text-xs tracking-[0.12em] text-ink-soft uppercase">
                  {fact.label}
                </dt>
                <dd className="text-base text-ink">
                  {fact.href ? (
                    <a
                      href={fact.href}
                      className="break-all text-ink underline decoration-rule-hard decoration-2 underline-offset-4 hover:text-red"
                    >
                      {fact.value}
                    </a>
                  ) : (
                    <span className={fact.highlight ? 'text-red' : undefined}>
                      {fact.value}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
