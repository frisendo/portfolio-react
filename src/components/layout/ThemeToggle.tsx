import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { THEME_LABELS, translations } from '@/lib/i18n'
import { useUIStore } from '@/store/useUIStore'

export function ThemeToggle() {
  // Un selector por dato: este componente solo se repinta si cambia lo que lee.
  const theme = useUIStore((state) => state.theme)
  const toggleTheme = useUIStore((state) => state.toggleTheme)
  const language = useUIStore((state) => state.language)

  const labels = THEME_LABELS[language]
  const nextTheme = theme === 'light' ? 'dark' : 'light'

  return (
    <Tooltip>
      {/* `asChild` evita el botón dentro de un botón: el disparador del tooltip
          y el botón del tema son el mismo elemento. */}
      <TooltipTrigger asChild>
        <Button
          variant="outline"
          onClick={toggleTheme}
          className="h-auto border-2 border-ink px-4 py-2 font-mono text-xs uppercase"
        >
          {labels[nextTheme]}
        </Button>
      </TooltipTrigger>

      <TooltipContent className="font-mono text-xs">
        {translations[language].themeTooltip}
      </TooltipContent>
    </Tooltip>
  )
}
