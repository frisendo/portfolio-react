import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Language } from '@/lib/i18n'

export type Theme = 'light' | 'dark'

interface UIState {
  theme: Theme
  language: Language
  toggleTheme: () => void
  setLanguage: (language: Language) => void
}

/**
 * Estado de interfaz compartido: lo leen el hero, los controles y las secciones.
 * `persist` lo guarda en `localStorage`, así que sobrevive a la recarga.
 */
export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      theme: 'light',
      language: 'es',
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setLanguage: (language) => set({ language }),
    }),
    { name: 'portfolio-ui' },
  ),
)
