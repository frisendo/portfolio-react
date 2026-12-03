import { env } from '@/lib/env'

/**
 * Distintivo de entorno: recuerda en qué modo corre la aplicación y de dónde
 * está pidiendo los datos. Es información técnica para quien desarrolla, así que
 * no pasa por `i18n` ni recibe props.
 *
 * El `return null` temprano basta porque un componente que devuelve `null` no
 * pinta nada: no hay nodo en el DOM, ni estilos, ni oyentes. Y `env.isProduction`
 * sale de `import.meta.env.PROD`, que Vite sustituye por el literal `true` al
 * construir: en el build la condición ya no es una variable sino una constante,
 * de modo que el minificador puede descartar la rama muerta y el distintivo no
 * llega al bundle de producción.
 */
export function EnvBadge() {
  if (env.isProduction) return null

  return (
    // `pointer-events-none` para que no robe clics a lo que tenga debajo, y
    // `z-30` para quedarse por debajo del nav fijo (`z-40`).
    <div className="pointer-events-none fixed bottom-4 left-4 z-30 flex flex-col gap-1 border-2 border-ink bg-paper-2 px-3 py-2 font-mono text-xs shadow-hard-sm">
      <span className="tracking-[0.16em] text-red uppercase">{env.mode}</span>
      <span className="text-ink-soft">
        datos: <span className="text-ink">{env.apiUrl}</span>
      </span>
    </div>
  )
}
