/**
 * El único sitio del proyecto donde se lee `import.meta.env`. Tener una sola
 * puerta permite ver de un vistazo qué variables necesita la aplicación y poner
 * los valores por defecto en un lugar, no repartidos por cada componente.
 *
 * Todo lo que lleva el prefijo `VITE_` se sustituye en el bundle y termina
 * publicado en el navegador de cualquiera que abra la página: aquí no va ningún
 * secreto. Una clave de API privada o un token se quedan en el servidor.
 */
export const env = {
  /**
   * Sin el valor por defecto, una variable ausente es `undefined` y la URL final
   * acaba siendo `undefined/projects.json`: una petición que falla con un 404
   * confuso sin que nada avise de que faltaba la variable. Con `??` el fallo se
   * convierte en el comportamiento de siempre — los JSON de `public/data/`.
   */
  apiUrl: import.meta.env.VITE_API_URL ?? '/data',

  /** `development`, `production`, o el nombre que se pase con `vite --mode`. */
  mode: import.meta.env.MODE,

  /** `true` en cualquier build de producción, sea cual sea el modo. */
  isProduction: import.meta.env.PROD,
}

