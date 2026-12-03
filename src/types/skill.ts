/** Tres niveles, ni uno más: la insignia sabe pintarlos todos. */
export type SkillLevel = 'basico' | 'intermedio' | 'avanzado'

/** Las categorías son las columnas de la sección de habilidades. */
export type SkillCategory = 'frontend' | 'backend' | 'ai'

export interface Skill {
  name: string
  category: SkillCategory
  level: SkillLevel
}
