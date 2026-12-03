import type { Skill } from '@/types/skill'

/**
 * Las habilidades son pocas y estables: viven en el código, no en un JSON.
 *
 * `satisfies` comprueba que cada objeto cumple `Skill` —un `'avanzdo'` mal
 * escrito falla aquí mismo— pero, a diferencia de `: Skill[]`, el array conserva
 * sus valores literales: `skills[0].level` es `'intermedio'`, no `SkillLevel`.
 *
 * Los nombres no se traducen: son nombres propios de tecnologías y siglas que
 * se escriben igual en los dos idiomas. Por eso `Skill.name` es un `string` y
 * no un `Record<Language, string>`.
 */
export const skills = [
  { name: 'HTML & CSS', category: 'frontend', level: 'intermedio' },
  { name: 'JavaScript', category: 'frontend', level: 'intermedio' },
  { name: 'TypeScript', category: 'frontend', level: 'basico' },
  { name: 'React', category: 'frontend', level: 'basico' },
  { name: 'Tailwind CSS', category: 'frontend', level: 'basico' },
  { name: 'Git & GitHub', category: 'backend', level: 'intermedio' },
  { name: 'JMeter', category: 'backend', level: 'intermedio' },
  { name: 'Node.js', category: 'backend', level: 'basico' },
  { name: 'SQL', category: 'backend', level: 'basico' },
  { name: 'IA generativa (LLMs)', category: 'ai', level: 'intermedio' },
  { name: 'Prompt engineering', category: 'ai', level: 'intermedio' },
  { name: 'Automatización con IA', category: 'ai', level: 'intermedio' },
] satisfies Skill[]
