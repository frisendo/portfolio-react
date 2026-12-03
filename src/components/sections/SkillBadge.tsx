import { cn } from '@/lib/utils'
import { useUIStore } from '@/store/useUIStore'
import { translations } from '@/lib/i18n'
import type { SkillLevel } from '@/types/skill'

interface SkillBadgeProps {
  name: string
  level: SkillLevel
}

/** Cuántos de los tres cuadros van rellenos, y de qué color va la etiqueta. */
const LEVEL_STEPS: Record<SkillLevel, number> = {
  basico: 1,
  intermedio: 2,
  avanzado: 3,
}

const LEVEL_TEXT: Record<SkillLevel, string> = {
  basico: 'text-ink-soft',
  intermedio: 'text-ink',
  avanzado: 'text-red',
}

const STEPS = [0, 1, 2]

export function SkillBadge({ name, level }: SkillBadgeProps) {
  // Está a tres niveles de App y no ha hecho falta pasarle el idioma por props.
  const language = useUIStore((state) => state.language)

  return (
    <li className="flex items-center justify-between gap-4 border-b border-rule pb-2 last:border-b-0">
      <span className="text-base">{name}</span>

      <span className="flex items-center gap-3">
        <span
          className={cn(
            'font-mono text-xs tracking-[0.12em] uppercase',
            LEVEL_TEXT[level],
          )}
        >
          {translations[language].levels[level]}
        </span>

        {/* El medidor repite el dato para quien lo lee de un vistazo; el texto
            de al lado es el que anuncian los lectores de pantalla. */}
        <span className="flex gap-1" aria-hidden="true">
          {STEPS.map((step) => (
            <span
              key={step}
              className={cn(
                'h-2.5 w-2.5 border',
                step < LEVEL_STEPS[level]
                  ? 'border-current bg-current'
                  : 'border-rule-hard',
                LEVEL_TEXT[level],
              )}
            />
          ))}
        </span>
      </span>
    </li>
  )
}
