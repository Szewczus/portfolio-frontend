import { useState, type SubmitEvent } from 'react'
import { sendContactMessage, type ContactResult } from '@/api/contact'
import { Button } from '@/components/ui/button'
import type { Translations } from '@/language/translations'

type Status = 'idle' | 'sending' | 'blank' | 'failed' | ContactResult

const fieldClass =
    'w-full rounded-lg border bg-background/60 px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'

export function ContactForm({ texts }: { texts: Translations['contact'] }) {
    const [status, setStatus] = useState<Status>('idle')

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        if (status === 'sending') return

        const form = event.currentTarget
        const data = new FormData(form)
        const read = (field: string) => String(data.get(field) ?? '').trim()
        const message = {
            emailAddressFrom: read('email'),
            name: read('name'),
            surname: read('surname'),
            content: read('about'),
        }

        // `required` accepts spaces, but the API does not.
        if (Object.values(message).some((value) => value === '')) {
            setStatus('blank')
            return
        }

        setStatus('sending')
        try {
            const result = await sendContactMessage({ ...message, website: read('website') })
            // A duplicate has already been delivered, so for the sender it is a success too.
            if (result === 'sent' || result === 'duplicate') form.reset()
            setStatus(result)
        } catch (error) {
            console.error(error)
            setStatus('failed')
        }
    }

    // Limits match the validation in POST /api/contact.
    return (
        <form onSubmit={handleSubmit} className="grid gap-4 rounded-xl border p-6">
            <input name="email" type="email" required maxLength={254} autoComplete="email" placeholder={texts.email} aria-label={texts.email} className={fieldClass} />
            <div className="grid gap-4 sm:grid-cols-2">
                <input name="name" required maxLength={100} autoComplete="given-name" placeholder={texts.name} aria-label={texts.name} className={fieldClass} />
                <input name="surname" required maxLength={100} autoComplete="family-name" placeholder={texts.surname} aria-label={texts.surname} className={fieldClass} />
            </div>
            <textarea name="about" required maxLength={5000} rows={5} placeholder={texts.about} aria-label={texts.about} className={`${fieldClass} resize-y`} />
            {/* Honypot: hidden from people and screen readers. The API ignores messages with this field filled in. */}
            <div className="sr-only" aria-hidden="true">
                <input name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <Button type="submit" disabled={status === 'sending'} className="bg-amber-400 text-slate-950 hover:bg-amber-300">
                {status === 'sending' ? texts.sending : texts.send}
            </Button>
            <p role="status" className={status === 'blank' || status === 'invalid' || status === 'failed' ? 'text-sm text-destructive' : 'text-sm'}>
                {status !== 'idle' && status !== 'sending' && texts[status]}
            </p>
        </form>
    )
}
