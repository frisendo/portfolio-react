import { useMemo, useState } from 'react'
import { cn } from '@/lib/utils'
import { useProjects } from '@/hooks/useProjects'
import { useUIStore } from '@/store/useUIStore'
import { translations } from '@/lib/i18n'
import { ProjectGrid } from '@/components/projects/ProjectGrid'

const ALL = 'all'

export function Projects() {
  const [activeTech, setActiveTech] = useState(ALL)
  const language = useUIStore((state) => state.language)
  const t = translations[language]
  const [showMore, setShowMore] = useState(false)

  // Ni `useEffect`, ni tres `useState`, ni bandera de cancelación: el hook
  // devuelve los datos y el estado de la petición ya resueltos.
  const { data, isPending, isError, refetch } = useProjects()

  const projects = useMemo(() => data ?? [], [data])

  /** Las tecnologías del filtro salen de los propios datos, sin lista aparte. */
  const techFilters = useMemo(
    () => [ALL, ...new Set(projects.flatMap((project) => project.tech))],
    [projects],
  )

  const visibleProjects =
    activeTech === ALL
      ? projects
      : projects.filter((project) => project.tech.includes(activeTech))

  return (
    <section id="proyectos" className="px-6 py-20 sm:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <header className="flex flex-col gap-3 border-b-3 border-ink pb-5">
          <p className="font-mono text-sm tracking-[0.2em] text-red uppercase">
            {t.projectsKicker}
          </p>
          <h2 className="text-4xl tracking-tight sm:text-5xl">
            {t.projectsTitle}
          </h2>
        </header>

        {/* El filtro se construye con los datos, así que llega con ellos. */}
        {projects.length > 0 && (
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label={t.filterLabel}
          >
            {techFilters.map((tech) => {
              const isActive = tech === activeTech

              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() => setActiveTech(tech)}
                  aria-pressed={isActive}
                  className={cn(
                    'border-2 px-4 py-2 font-mono text-xs uppercase',
                    isActive
                      ? 'border-ink bg-ink text-paper'
                      : 'border-rule-hard text-ink-soft hover:border-ink hover:text-ink',
                  )}
                >
                  {tech === ALL ? t.allTech : tech}
                </button>
              )
            })}
          </div>
        )}

        <ProjectGrid
          projects={visibleProjects}
          isPending={isPending}
          isError={isError}
          onRetry={() => refetch()}
          showMore={showMore}
        />

        <button
          type="button"
          onClick={() => setShowMore(!showMore)}
          className="font-mono text-xs tracking-[0.12em] uppercase border-2 px-4 py-2 w-fit cursor-pointer"
        >
          {showMore ? 'Ver menos' : 'Ver más'}
        </button>

        {projects.length > 0 && (
          <p className="font-mono text-sm text-ink-soft">
            {t.projectsCounter(visibleProjects.length, projects.length)}
          </p>
        )}
      </div>
    </section>
  )
}
