import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { translations } from "@/lib/i18n";
import { useUIStore } from "@/store/useUIStore";
import type { Project, ProjectStatus } from "@/types/project";

/**
 * Las props que ya describe `Project` no se vuelven a escribir: `Pick` las toma
 * de ahí, así que si el tipo cambia la tarjeta se entera al compilar. `summary`
 * es la excepción: llega ya resuelta al idioma activo y aquí es una cadena.
 */
interface ProjectCardProps extends Pick<
  Project,
  "title" | "tech" | "status" | "year"
> {
  summary: string;
}

/**
 * Un `Record` sobre la unión literal obliga a decidir los cuatro estados: añade
 * un quinto valor a `ProjectStatus` y el compilador señala este objeto. Que
 * varios compartan aspecto es una decisión, no un olvido.
 */
const CARD_VARIANTS: Record<ProjectStatus, string> = {
  live: "border-ink shadow-hard",
  beta: "border-ink shadow-hard",
  wip: "border-ink shadow-hard",
  archived: "border-rule-hard",
};

const STATUS_VARIANTS: Record<ProjectStatus, string> = {
  live: "border-red text-red",
  beta: "border-blue text-blue",
  wip: "border-blue text-blue",
  archived: "border-rule-hard text-ink-soft",
};

export function ProjectCard({
  title,
  summary,
  tech,
  status,
  year,
}: ProjectCardProps) {
  const language = useUIStore((state) => state.language);

  return (
    // `Card` es un `div` con estilos, no una caja negra: acepta `className` y
    // aquí recupera el aspecto del sistema —borde sólido y sombra dura— en vez
    // del que traía de fábrica.
    <Card
      className={cn(
        // `--card-spacing` es la variable con la que el propio componente
        // calcula sus paddings: se ajusta ahí en vez de pelearse con `p-7`.
        "relative h-full gap-4 border-2 bg-paper-2 text-base ring-0 [--card-spacing:--spacing(7)]",
        CARD_VARIANTS[status],
      )}
    >
      <CardHeader className="flex flex-row items-baseline justify-between gap-4">
        {/* La tarjeta entera abre el modal, pero quien recibe el foco y el
            teclado es un botón de verdad: el `after:absolute` estira su área
            de clic sobre toda la tarjeta. Un `div` con `onClick` no vale. */}
        <DialogTrigger asChild>
          <button
            type="button"
            className="text-left cursor-pointer font-serif text-2xl font-bold text-ink after:absolute after:inset-0 after:content-[''] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-blue"
          >
            {title}
          </button>
        </DialogTrigger>

        <span className="font-mono text-xs text-ink-soft">{year}</span>
      </CardHeader>

      <CardContent className="flex-1">
        <p className="text-base text-ink-soft">{summary}</p>
      </CardContent>

      {/* El pie venía con borde superior y fondo gris: no es este sistema. */}
      <CardFooter className="flex-wrap gap-2 border-t-0 bg-transparent">
        <Badge
          variant="outline"
          className={cn(
            "h-auto px-3 py-1 font-mono text-xs tracking-[0.12em] uppercase",
            STATUS_VARIANTS[status],
          )}
        >
          {translations[language].statuses[status]}
        </Badge>

        <ul className="flex flex-wrap gap-2">
          {tech.map((item) => (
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
      </CardFooter>
    </Card>
  );
}
