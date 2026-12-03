import type { Language } from '@/lib/i18n'

/**
 * Una unión literal, no un `string`: el compilador solo acepta estos cuatro
 * valores y obliga a cubrirlos todos allí donde se ramifica por el estado.
 */
export type ProjectStatus = 'live' | 'beta' | 'archived' | 'wip'

/** Una tecnología del stack y la razón por la que está en el proyecto. */
export interface ProjectStackItem {
  /** El nombre es un nombre propio: no se traduce. */
  name: string
  note: Record<Language, string>
}

/**
 * El caso de estudio de un proyecto: lo que se lee en el modal cuando hay algo
 * que contar. Va aparte de `Project` y es opcional a propósito — la tarjeta y
 * el filtro solo necesitan los campos de arriba, así que un proyecto sin caso
 * de estudio sigue siendo un `Project` válido.
 */
export interface ProjectDetail {
  role: Record<Language, string>
  /** La tesis del proyecto en una frase, y la nota que la matiza. */
  thesis: Record<Language, string>
  thesisNote: Record<Language, string>
  stack: ProjectStackItem[]
  features: Record<Language, string[]>
  architecture?: Record<Language, string>
  learnings: Record<Language, string>
}

/** El contrato entre `public/data/projects.json` y los componentes. */
export interface Project {
  id: string
  title: string
  /** El resumen va en la tarjeta; la descripción, en el modal de detalle. */
  summary: Record<Language, string>
  description: Record<Language, string>
  tech: string[]
  status: ProjectStatus
  year: number
  /** Opcionales: no todo proyecto tiene repositorio público ni URL. */
  repoUrl?: string
  liveUrl?: string
  /** El periodo completo, cuando el proyecto abarca más de un año. */
  period?: string
  detail?: ProjectDetail
}
