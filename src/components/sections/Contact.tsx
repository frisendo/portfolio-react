import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { translations } from '@/lib/i18n'
import { useUIStore } from '@/store/useUIStore'

/** Qué campos pueden estar mal. La clave es el `name` del campo en el DOM. */
type FieldName = 'name' | 'email' | 'message'
type FormErrors = Partial<Record<FieldName, string>>

/** Los cuatro momentos del envío. Cada uno pinta algo distinto en la interfaz. */
type SubmitState = 'idle' | 'sending' | 'sent' | 'error'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** El nombre con el que Netlify registró el formulario en `index.html`. */
const FORM_NAME = 'contact'

const FIELD_CLASSES =
  'h-auto rounded-none border-2 border-ink bg-paper-2 px-4 py-3 text-base text-ink aria-invalid:border-red'

export function Contact() {
  const language = useUIStore((state) => state.language)
  const t = translations[language]

  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<SubmitState>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Sin `preventDefault` el navegador recarga la página y se lleva el estado.
    event.preventDefault()

    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '').trim()
    const email = String(form.get('email') ?? '').trim()
    const message = String(form.get('message') ?? '').trim()

    const nextErrors: FormErrors = {}
    if (name.length === 0) nextErrors.name = t.formErrors.name
    if (!EMAIL.test(email)) nextErrors.email = t.formErrors.email
    if (message.length < 10) nextErrors.message = t.formErrors.message

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle')
      return
    }

    setStatus('sending')

    // Netlify Forms recibe los envíos en la propia raíz del sitio, codificados
    // como un formulario clásico. `form-name` es obligatorio: es lo que le dice
    // a Netlify a cuál de los formularios registrados pertenece este envío.
    //
    // Ese endpoint solo existe cuando el sitio lo sirve Netlify. En `npm run dev`
    // no hay nadie escuchando en `/`, así que el envío falla y cae en el estado
    // de error: es lo esperado en local, no un bug.
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': FORM_NAME,
          name,
          email,
          message,
          // El campo trampa viaja vacío desde una persona y relleno desde un bot:
          // si no se envía, Netlify no tiene nada que comprobar.
          'bot-field': String(form.get('bot-field') ?? ''),
        }).toString(),
      })

      setStatus(response.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contacto" className="px-6 py-20 sm:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <header className="flex flex-col gap-3 border-b-3 border-ink pb-5">
          <p className="font-mono text-sm tracking-[0.2em] text-red uppercase">
            {t.contactKicker}
          </p>
          <h2 className="text-4xl tracking-tight sm:text-5xl">
            {t.contactTitle}
          </h2>
        </header>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <p className="max-w-md text-lg text-ink-soft">{t.contactIntro}</p>

          <form
            noValidate
            name={FORM_NAME}
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className="flex flex-col gap-6 border-2 border-ink bg-paper-2 p-7 shadow-hard"
          >
            {/* El campo trampa: invisible para quien navega, tentador para un bot.
                Se esconde con una clase, nunca con `display:none` en línea, y sale
                del recorrido del tabulador y del lector de pantalla. */}
            <p className="hidden">
              <label htmlFor="bot-field">Bot field</label>
              <input
                id="bot-field"
                name="bot-field"
                type="text"
                tabIndex={-1}
                aria-hidden="true"
                autoComplete="off"
              />
            </p>

            <Field id="name" label={t.formName} error={errors.name}>
              <Input
                id="name"
                name="name"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className={FIELD_CLASSES}
              />
            </Field>

            <Field id="email" label={t.formEmail} error={errors.email}>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={FIELD_CLASSES}
              />
            </Field>

            <Field id="message" label={t.formMessage} error={errors.message}>
              <Textarea
                id="message"
                name="message"
                rows={5}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={cn(FIELD_CLASSES, 'min-h-32')}
              />
            </Field>

            <div className="flex flex-wrap items-center gap-4">
              <Button
                type="submit"
                disabled={status === 'sending'}
                className="h-auto px-6 py-3 font-mono text-sm uppercase shadow-hard-sm"
              >
                {status === 'sending' ? t.formSending : t.formSend}
              </Button>

              {status === 'sent' && (
                <p
                  role="status"
                  className="font-mono text-xs text-red uppercase"
                >
                  {t.formSuccess}
                </p>
              )}

              {status === 'error' && (
                <p role="alert" className="max-w-sm text-sm text-red">
                  {t.formError}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

interface FieldProps {
  id: FieldName
  label: string
  error?: string
  children: ReactNode
}

/** Etiqueta, campo y error: el trío que se repite tres veces. */
function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      {/* `htmlFor` es lo que une la etiqueta con el campo: sin él, pulsar el
          texto no enfoca nada y el lector de pantalla lee un campo sin nombre. */}
      <label
        htmlFor={id}
        className="font-mono text-xs tracking-[0.12em] text-ink-soft uppercase"
      >
        {label}
      </label>

      {children}

      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-red">
          {error}
        </p>
      )}
    </div>
  )
}
