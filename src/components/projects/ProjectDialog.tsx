import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { translations } from '@/lib/i18n'
import { paragraphs } from '@/lib/utils'
import { useUIStore } from '@/store/useUIStore'
import type { Project } from '@/types/project'

interface ProjectDialogProps {
  project: Project
}

/**
 * El contenido del modal. El `Dialog` que lo abre está en `ProjectGrid`, junto
 * a la tarjeta que hace de disparador.
 *
 * Todo lo difícil —atrapar el foco, cerrar con Esc, bloquear el scroll de
 * detrás, devolver el foco al disparador al cerrar, marcar el resto de la
 * página como inerte para los lectores de pantalla— lo pone Radix. Aquí solo
 * hay contenido y clases.
 */
export function ProjectDialog({ project }: ProjectDialogProps) {
  const language = useUIStore((state) => state.language)
  const t = translations[language]

  // El caso de estudio es opcional en `Project`: se saca a una variable para no
  // repetir `project.detail?.` en cada bloque.
  const detail = project.detail

  return (
    // El botón de cierre que trae el componente está en inglés y no sabe de
    // idiomas: se apaga y se pone el nuestro, sin tocar `src/components/ui/`.
    <DialogContent
      showCloseButton={false}
      className="max-h-[85dvh] gap-6 overflow-y-auto border-2 border-ink bg-paper-2 p-8 sm:max-w-2xl"
    >
      <DialogHeader className="gap-3 text-left">
        <p className="font-mono text-xs tracking-[0.2em] text-red uppercase">
          {t.projectDetail}
        </p>

        {/* Sin `DialogTitle` el modal no tiene nombre para un lector de
            pantalla, y Radix además avisa por consola. No es opcional. */}
        <DialogTitle className="font-serif text-3xl leading-tight font-bold text-ink">
          {project.title}
        </DialogTitle>

        <DialogDescription className="text-base text-ink-soft">
          {project.summary[language]}
        </DialogDescription>
      </DialogHeader>

      <div className="flex flex-col gap-7">
        {/* La tesis solo existe en los proyectos con caso de estudio, así que
            todo este bloque va detrás de una comprobación de `detail`. */}
        {detail && (
          <section className="flex flex-col gap-2 border-l-8 border-red pl-6">
            <p className="font-mono text-xs tracking-[0.12em] text-red uppercase">
              {t.projectThesis}
            </p>
            <p className="font-serif text-xl leading-snug font-bold text-ink">
              {detail.thesis[language]}
            </p>
            <p className="text-base text-ink-soft">
              {detail.thesisNote[language]}
            </p>
          </section>
        )}

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-rule py-4 font-mono text-xs tracking-[0.12em] uppercase">
          <span className="text-ink">{project.period ?? project.year}</span>
          <span className="text-red">{t.statuses[project.status]}</span>
          {detail && (
            <span className="text-ink-soft">{detail.role[language]}</span>
          )}
        </div>

        <section className="flex flex-col gap-3">
          {paragraphs(project.description[language]).map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed text-ink">
              {paragraph}
            </p>
          ))}
        </section>

        {detail ? (
          <>
            <section className="flex flex-col gap-4">
              <h3 className="font-mono text-xs tracking-[0.12em] text-red uppercase">
                {t.projectStack}
              </h3>
              <p className="text-sm text-ink-soft">{t.projectStackHint}</p>

              <ul className="flex flex-col">
                {detail.stack.map((item) => (
                  <li
                    key={item.name}
                    className="flex flex-col gap-1 border-b border-rule py-4 first:pt-0 last:border-b-0 last:pb-0"
                  >
                    <p className="font-mono text-sm text-ink">{item.name}</p>
                    <p className="text-base text-ink-soft">
                      {item.note[language]}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="flex flex-col gap-4">
              <h3 className="font-mono text-xs tracking-[0.12em] text-red uppercase">
                {t.projectFeatures}
              </h3>
              <ul className="flex flex-col gap-2">
                {detail.features[language].map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-3 text-base text-ink-soft"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-2 shrink-0 bg-red"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            {/* No todos los proyectos tienen algo que contar de arquitectura. */}
            {detail.architecture && (
              <section className="flex flex-col gap-3">
                <h3 className="font-mono text-xs tracking-[0.12em] text-red uppercase">
                  {t.projectArchitecture}
                </h3>
                <p className="text-base leading-relaxed text-ink">
                  {detail.architecture[language]}
                </p>
              </section>
            )}

            <section className="flex flex-col gap-2 bg-paper p-6">
              <h3 className="font-mono text-xs tracking-[0.12em] text-red uppercase">
                {t.projectLearnings}
              </h3>
              <p className="text-base leading-relaxed text-ink">
                {detail.learnings[language]}
              </p>
            </section>
          </>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <li key={item}>
                <Badge
                  variant="outline"
                  className="h-auto border-rule-hard px-3 py-1 font-mono text-xs text-ink"
                >
                  {item}
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </div>

      <DialogFooter className="flex-row flex-wrap justify-start gap-3 sm:justify-start">
        {project.repoUrl && (
          // `asChild` hace que el botón *sea* el enlace: un solo elemento en el
          // DOM, con el aspecto del botón y el comportamiento de un `<a>`.
          <Button asChild variant="outline" className="h-auto px-4 py-2 font-mono text-xs uppercase">
            <a href={project.repoUrl} target="_blank" rel="noreferrer">
              {t.projectRepo}
            </a>
          </Button>
        )}

        {project.liveUrl && (
          <Button asChild className="h-auto px-4 py-2 font-mono text-xs uppercase">
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              {t.projectLive}
            </a>
          </Button>
        )}

        <DialogClose asChild>
          <Button
            variant="ghost"
            className="ml-auto h-auto px-4 py-2 font-mono text-xs uppercase"
          >
            {t.close}
          </Button>
        </DialogClose>
      </DialogFooter>
    </DialogContent>
  )
}
