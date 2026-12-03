import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { TooltipProvider } from '@/components/ui/tooltip'
import './index.css'
import { App } from '@/App'

/**
 * El cliente es la caché. Se crea una sola vez, fuera del render: si se creara
 * dentro de un componente, cada render tiraría la caché anterior a la basura.
 */
const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      {/* Los tooltips comparten un temporizador: si ya hay uno abierto, el
          siguiente aparece sin esperar. Ese estado vive en el proveedor. */}
      <TooltipProvider>
        <App />
      </TooltipProvider>
      {/* Solo se incluye en desarrollo: Vite elimina esta rama en el build. */}
      {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
    </QueryClientProvider>
  </StrictMode>,
)
