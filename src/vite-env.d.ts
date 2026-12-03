/// <reference types="vite/client" />

// Este archivo no puede tener imports de nivel superior: en cuanto los tiene deja
// de ser un script global y pasa a ser un módulo, y entonces las interfaces de
// abajo ya no se fusionan con las de Vite — declararían otras nuevas, vacías.

/**
 * Vite declara `ImportMetaEnv` con `BASE_URL`, `MODE`, `DEV`, `PROD` y `SSR`.
 * Aquí se le añaden las variables propias del proyecto: al ser una interfaz, las
 * declaraciones se fusionan y `import.meta.env.VITE_API_URL` queda tipada como
 * `string` en lugar de caer en el `any` de reserva.
 */
interface ImportMetaEnv {
  /** Base de la que se piden los datos de los proyectos. Ver `src/lib/env.ts`. */
  readonly VITE_API_URL: string
}
