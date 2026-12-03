import { Dialog } from "@/components/ui/dialog";
import { translations } from "@/lib/i18n";
import { useUIStore } from "@/store/useUIStore";
import type { Project } from "@/types/project";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectDialog } from "@/components/projects/ProjectDialog";

interface ProjectGridProps {
  projects: Project[];
  isPending: boolean;
  isError: boolean;
  onRetry: () => void;
  showMore: boolean;
}

const SKELETON_CARDS = [0, 1, 2];

/**
 * La rejilla es la que dibuja los tres estados de la petición. No sabe nada de
 * `fetch` ni de la caché: recibe el resultado ya resuelto y decide qué pintar.
 */
export function ProjectGrid({
  projects,
  isPending,
  isError,
  onRetry,
  showMore,
}: ProjectGridProps) {
  const language = useUIStore((state) => state.language);
  const t = translations[language];

  if (isPending) {
    return (
      <div
        className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
        aria-busy="true"
        aria-label={t.projectsLoading}
      >
        {SKELETON_CARDS.map((index) => (
          // El esqueleto copia la silueta de la tarjeta real: misma altura y
          // mismos bloques, para que al llegar los datos nada salte de sitio.
          <div
            key={index}
            aria-hidden="true"
            className="flex animate-pulse flex-col gap-4 border-2 border-rule-hard bg-paper-2 p-7"
          >
            <div className="h-7 w-2/3 bg-rule" />
            <div className="h-4 w-full bg-rule" />
            <div className="h-4 w-5/6 bg-rule" />
            <div className="mt-2 flex gap-2">
              <div className="h-6 w-20 bg-rule" />
              <div className="h-6 w-16 bg-rule" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div
        role="alert"
        className="flex flex-col items-start gap-4 border-l-8 border-red bg-paper-2 p-7"
      >
        <p className="font-mono text-sm tracking-[0.12em] text-red uppercase">
          {t.projectsErrorKicker}
        </p>
        <p className="text-base text-ink-soft">{t.projectsError}</p>
        <button
          type="button"
          onClick={onRetry}
          className="border-2 border-ink bg-ink px-4 py-2 font-mono text-xs text-paper uppercase"
        >
          {t.retry}
        </button>
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <p className="border-2 border-dashed border-rule-hard p-7 text-base text-ink-soft">
        {t.projectsEmpty}
      </p>
    );
  }
  // si showMore es true, mostrar todos los proyectos, si no, mostrar solo 3
  const projectsToShow = showMore ? projects : projects.slice(0, 3);

  return (
    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {projectsToShow.map((project) => (
        // `Dialog` no pinta nada: es el estado abierto/cerrado compartido entre
        // el disparador —que vive dentro de la tarjeta— y el contenido.
        <Dialog key={project.id}>
          <ProjectCard
            title={project.title}
            summary={project.summary[language]}
            tech={project.tech}
            status={project.status}
            year={project.year}
          />
          <ProjectDialog project={project} />
        </Dialog>
      ))}
    </div>
  );
}
