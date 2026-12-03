import { ArrowUpRightIcon } from 'lucide-react'
import { jobs } from '@/data/experience'
import { translations } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { useUIStore } from '@/store/useUIStore'
import type { Job } from '@/types/experience'

export function Experience() {
  const language = useUIStore((state) => state.language)
  const t = translations[language]

  /**
   * El periodo se compone aquí y no en los datos: «Presente» es texto de
   * interfaz y tiene que cambiar con el selector de idioma.
   */
  function formatPeriod(job: Job) {
    if (!job.to) return `${job.from} — ${t.present}`
    if (job.to === job.from) return job.from
    return `${job.from} — ${job.to}`
  }

  return (
    <section id="experiencia" className="px-6 py-20 sm:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <header className="flex flex-col gap-3 border-b-3 border-ink pb-5">
          <p className="font-mono text-sm tracking-[0.2em] text-red uppercase">
            {t.experienceKicker}
          </p>
          <h2 className="text-4xl tracking-tight sm:text-5xl">
            {t.experienceTitle}
          </h2>
        </header>

        <ol className="flex flex-col gap-7">
          {jobs.map((job) => {
            const isCurrent = !job.to

            return (
              <li
                key={job.id}
                className={cn(
                  'flex flex-col gap-4 border-l-4 bg-paper-2 p-7 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-x-7',
                  // El puesto actual lleva el acento; los anteriores, la regla.
                  isCurrent ? 'border-red' : 'border-rule-hard',
                )}
              >
                <p
                  className={cn(
                    'font-mono text-xs tracking-[0.12em] uppercase',
                    isCurrent ? 'text-red' : 'text-ink-soft',
                  )}
                >
                  {formatPeriod(job)}
                </p>

                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-2xl">{job.role[language]}</h3>

                    {job.companyUrl ? (
                      <a
                        href={job.companyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-fit items-center gap-1 font-mono text-sm text-blue underline decoration-2 underline-offset-4 hover:text-red"
                      >
                        {job.company}
                        <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
                      </a>
                    ) : (
                      <p className="font-mono text-sm text-ink-soft">
                        {job.company}
                      </p>
                    )}
                  </div>

                  <p className="text-base leading-relaxed text-ink-soft">
                    {job.description[language]}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
