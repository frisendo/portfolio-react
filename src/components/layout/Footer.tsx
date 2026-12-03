import { EMAIL, GITHUB_URL, LINKEDIN_URL, translations } from '@/lib/i18n'
import { useUIStore } from '@/store/useUIStore'

interface FooterProps {
  name: string
}

/** Los enlaces son los mismos en los dos idiomas: no pasan por `i18n`. */
const LINKS = [
  { label: 'GitHub', href: GITHUB_URL },
  { label: 'LinkedIn', href: LINKEDIN_URL },
]

export function Footer({ name }: FooterProps) {
  const language = useUIStore((state) => state.language)
  const t = translations[language]

  return (
    <footer className="border-t-2 border-ink px-6 py-10 sm:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-sm tracking-[0.16em] text-ink uppercase">
              {name}
            </p>
            {/* El año se calcula al renderizar: un pie con el año a mano
                envejece solo. */}
            <p className="font-mono text-xs text-ink-soft">
              © {new Date().getFullYear()} · {t.footerRights}
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <a
                href={`mailto:${EMAIL}`}
                className="font-mono text-xs tracking-[0.12em] text-ink uppercase underline decoration-rule-hard decoration-2 underline-offset-4 hover:text-red"
              >
                {t.aboutFacts.email}
              </a>
            </li>

            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs tracking-[0.12em] text-ink uppercase underline decoration-rule-hard decoration-2 underline-offset-4 hover:text-red"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="border-t border-rule pt-4 font-mono text-xs text-ink-soft">
          {t.footerBuiltWith}
        </p>
      </div>
    </footer>
  )
}
