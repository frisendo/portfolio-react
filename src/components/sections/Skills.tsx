import { skills } from '@/data/skills'
import type { SkillCategory } from '@/types/skill'
import { useUIStore } from '@/store/useUIStore'
import { translations } from '@/lib/i18n'
import { SkillBadge } from '@/components/sections/SkillBadge'

const CATEGORIES: SkillCategory[] = ['frontend', 'backend', 'ai']

export function Skills() {
  const language = useUIStore((state) => state.language)
  const t = translations[language]

  return (
    <section id="habilidades" className="px-6 py-20 sm:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <header className="flex flex-col gap-3 border-b-3 border-ink pb-5">
          <p className="font-mono text-sm tracking-[0.2em] text-red uppercase">
            {t.skillsKicker}
          </p>
          <h2 className="text-4xl tracking-tight sm:text-5xl">
            {t.skillsTitle}
          </h2>
        </header>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => (
            <article
              key={category}
              className="flex flex-col gap-4 border-2 border-ink bg-paper-2 p-7 shadow-hard"
            >
              <h3 className="text-2xl">{t.categories[category]}</h3>
              <ul className="flex flex-col gap-3">
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <SkillBadge
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                    />
                  ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
