import { education } from '@/data/education'
import { translations } from '@/lib/i18n'
import { useUIStore } from '@/store/useUIStore'

export function Education() {
  const language = useUIStore((state) => state.language)
  const t = translations[language]

  return (
    <section id="formacion" className="px-6 py-20 sm:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <header className="flex flex-col gap-3 border-b-3 border-ink pb-5">
          <p className="font-mono text-sm tracking-[0.2em] text-red uppercase">
            {t.educationKicker}
          </p>
          <h2 className="text-4xl tracking-tight sm:text-5xl">
            {t.educationTitle}
          </h2>
        </header>

        <ol className="grid gap-7 sm:grid-cols-2">
          {education.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-3 border-2 border-ink bg-paper-2 p-7 shadow-hard"
            >
              <p className="font-mono text-xs tracking-[0.12em] text-red uppercase">
                {item.period}
              </p>
              <h3 className="text-2xl leading-snug">{item.degree[language]}</h3>
              <p className="text-base text-ink-soft">
                {item.description[language]}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
