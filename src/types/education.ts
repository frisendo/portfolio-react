import type { Language } from '@/lib/i18n'

/** Un título o formación, con lo que se estudió en él. */
export interface EducationItem {
  id: string
  degree: Record<Language, string>
  description: Record<Language, string>
  period: string
}
