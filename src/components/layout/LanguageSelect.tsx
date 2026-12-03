import { Button } from '@/components/ui/button'
import { translations } from '@/lib/i18n'
import type { Language } from '@/lib/i18n'
import { useUIStore } from '@/store/useUIStore'

const LANGUAGES: Language[] = ['es', 'en']

export function LanguageSelect() {
  const language = useUIStore((state) => state.language)
  const setLanguage = useUIStore((state) => state.setLanguage)

  return (
    <div
      className="flex"
      role="group"
      aria-label={translations[language].languageLabel}
    >
      {LANGUAGES.map((option) => {
        const isActive = option === language

        return (
          // La variante de shadcn hace de condicional: no hace falta un mapa de
          // clases propio cuando el componente ya trae los dos aspectos.
          <Button
            key={option}
            variant={isActive ? 'default' : 'outline'}
            onClick={() => setLanguage(option)}
            aria-pressed={isActive}
            className="h-auto border-2 border-ink px-3 py-2 font-mono text-xs uppercase"
          >
            {option}
          </Button>
        )
      })}
    </div>
  )
}
