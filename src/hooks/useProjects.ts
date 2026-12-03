import { useQuery } from '@tanstack/react-query'
import { env } from '@/lib/env'
import type { Project } from '@/types/project'

/** Cinco minutos: el JSON es estático, no tiene sentido volver a pedirlo antes. */
const FIVE_MINUTES = 5 * 60 * 1000

/**
 * `fetch` solo rechaza si la red falla. Un 404 o un 500 llegan aquí como una
 * respuesta normal con `ok: false`, así que hay que comprobarlo a mano: si no,
 * `res.json()` intenta parsear la página de error y el fallo aparece disfrazado
 * de error de sintaxis.
 *
 * `response.json()` está tipado como `any`: es la única puerta por la que entra
 * un `any` al proyecto. Se recibe como `unknown` para que TypeScript no deje
 * usarlo sin mirar, se comprueba la forma mínima y solo entonces se afirma el
 * tipo. Ese `as` es una promesa: la hacemos aquí, en la frontera, y en un solo
 * sitio.
 */
async function fetchProjects(): Promise<Project[]> {
  const response = await fetch(`${env.apiUrl}/projects.json`)

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} al cargar los proyectos`)
  }

  const data: unknown = await response.json()

  if (!Array.isArray(data)) {
    throw new Error('El archivo de proyectos no contiene una lista')
  }

  return data as Project[]
}

/**
 * Los proyectos son estado de servidor: no los guarda nadie en la aplicación,
 * son una copia local de algo que vive fuera. Por eso no van al store de Zustand
 * sino a la caché de TanStack Query, que además trae carga, error y reintentos.
 */
export function useProjects() {
  return useQuery({
    // La clave identifica esta consulta en la caché. Si la petición dependiera
    // de una variable, esa variable iría también aquí.
    queryKey: ['projects'],
    queryFn: fetchProjects,
    staleTime: FIVE_MINUTES,
  })
}
