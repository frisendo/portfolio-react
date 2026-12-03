import type { Language } from '@/lib/i18n'

/** Un puesto de la trayectoria profesional. */
export interface Job {
  id: string
  /** El puesto sí se traduce; el nombre de la empresa, no. */
  role: Record<Language, string>
  company: string
  companyUrl?: string
  from: string
  /**
   * Sin `to`, el puesto es el actual y la etiqueta («Presente» / «Present») la
   * pone la interfaz: guardar aquí la palabra la dejaría fuera del selector de
   * idioma. Si `to` coincide con `from`, se muestra un año solo.
   */
  to?: string
  description: Record<Language, string>
}
