import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Une clases de Tailwind resolviendo los conflictos.
 *
 * `clsx` aplana condicionales (`false`, `undefined` y `null` se caen solos) y
 * `tailwind-merge` se queda con la última clase de cada familia: si llegan
 * `px-4` y `px-6`, gana `px-6` en lugar de depender del orden del CSS.
 *
 * Se usa siempre que una clase dependa de una prop o del estado. Para una lista
 * de clases fija, la cadena de siempre en el JSX basta. Los componentes de
 * shadcn lo dan por hecho: es lo que les permite aceptar `className`.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Parte un texto largo en párrafos. En los datos, un párrafo se separa del
 * siguiente con una línea en blanco (`\n\n`), igual que en Markdown: así el
 * JSON guarda texto plano y es el componente el que decide cómo pintarlo.
 */
export function paragraphs(text: string) {
  return text.split('\n\n')
}
