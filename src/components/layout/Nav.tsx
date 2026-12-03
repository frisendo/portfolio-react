import { MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { translations } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/store/useUIStore";
import { LanguageSelect } from "@/components/layout/LanguageSelect";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

interface NavProps {
  name: string;
}

/**
 * Las secciones a las que apunta el nav, en el orden en que aparecen.
 *
 * Son ocho y no caben todas en una barra: `compact` marca las que aguantan
 * desde tablet. Las demás aparecen a partir de pantalla grande, y en móvil
 * están todas en el panel lateral.
 */
const SECTIONS = [
  { id: "sobre-mi", key: "about", compact: true },
  { id: "experiencia", key: "experience", compact: true },
  { id: "proyectos", key: "projects", compact: true },
  { id: "habilidades", key: "skills", compact: false },
  { id: "formacion", key: "education", compact: false },
  { id: "contacto", key: "contact", compact: true },
] as const;

/** En el panel móvil sí cabe «Inicio», que en la barra ya es el nombre. */
const MOBILE_SECTIONS = [{ id: "inicio", key: "home" }, ...SECTIONS] as const;

export function Nav({ name }: NavProps) {
  const language = useUIStore((state) => state.language);
  const t = translations[language];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b-2 border-ink bg-paper/95 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-3 lg:px-0">
        <a
          href="#inicio"
          className="font-mono text-sm tracking-[0.16em] text-ink uppercase text-nowrap"
        >
          {name}
        </a>

        <div className="flex items-center gap-2">
          {/* Los enlaces solo caben a partir de tablet. En móvil van al panel. */}
          <ul className="hidden items-center gap-1 md:flex">
            {SECTIONS.map((section) => (
              <li
                key={section.id}
                className={cn(!section.compact && "hidden lg:block")}
              >
                <Button
                  asChild
                  variant="ghost"
                  className="h-auto px-3 py-2 font-mono text-xs uppercase"
                >
                  <a href={`#${section.id}`}>{t.nav[section.key]}</a>
                </Button>
              </li>
            ))}
          </ul>

          <LanguageSelect />
          <ThemeToggle />

          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="outline" size="icon" aria-label={t.navMenu}>
                <MenuIcon />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              showCloseButton={false}
              className="overflow-y-auto border-l-2 border-ink bg-paper-2 p-7"
            >
              <SheetHeader className="p-0">
                {/* Igual que el modal: sin título, el panel no tiene nombre
                    para un lector de pantalla. */}
                <SheetTitle className="font-mono text-xs tracking-[0.2em] text-red uppercase">
                  {t.navMenuTitle}
                </SheetTitle>
              </SheetHeader>

              <ul className="flex flex-col">
                {MOBILE_SECTIONS.map((section) => (
                  <li key={section.id}>
                    {/* `SheetClose` cierra el panel al pulsar; sin esto el
                        enlace navega y el panel se queda abierto encima. */}
                    <SheetClose asChild>
                      <a
                        href={`#${section.id}`}
                        className="block border-b border-rule py-3 font-serif text-xl font-bold text-ink"
                      >
                        {t.nav[section.key]}
                      </a>
                    </SheetClose>
                  </li>
                ))}
              </ul>

              <SheetClose asChild>
                <Button
                  variant="ghost"
                  className="mt-auto h-auto self-start px-4 py-2 font-mono text-xs uppercase"
                >
                  {t.close}
                </Button>
              </SheetClose>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
