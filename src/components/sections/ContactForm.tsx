import { useState, type SubmitEvent } from 'react'
import { sendContactMessage } from '@/api/contact'
import { Button } from '@/components/ui/button'

type Status = 'idle' | 'sending' | 'sent' | 'blank' | 'failed'

const MESSAGES: Partial<Record<Status, string>> = {
    sent: 'Thank you! Your message has been sent.',
    blank: 'Please fill in all fields.',
    failed: 'Could not send the message. Please try again.',
}

const fieldClass =
    'w-full rounded-lg border bg-background/60 px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'

export function ContactForm() {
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
            await sendContactMessage(message)
            form.reset()
            setStatus('sent')
        } catch (error) {
            console.error(error)
            setStatus('failed')
        }
    }

    // Limits match the validation in POST /api/contact.
    return (
        <form onSubmit={handleSubmit} className="grid gap-4 rounded-xl border p-6">
            <input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="Email" aria-label="Email" className={fieldClass} />
            <div className="grid gap-4 sm:grid-cols-2">
                <input name="name" required maxLength={100} autoComplete="given-name" placeholder="Name" aria-label="Name" className={fieldClass} />
                <input name="surname" required maxLength={100} autoComplete="family-name" placeholder="Surname" aria-label="Surname" className={fieldClass} />
            </div>
            <textarea name="about" required maxLength={5000} rows={5} placeholder="About" aria-label="About" className={`${fieldClass} resize-y`} />
            <Button type="submit" disabled={status === 'sending'} className="bg-amber-400 text-slate-950 hover:bg-amber-300">
                {status === 'sending' ? 'Sending…' : 'Send message'}
            </Button>
            <p role="status" className={status === 'sent' ? 'text-sm' : 'text-sm text-destructive'}>
                {MESSAGES[status]}
            </p>
        </form>
    )
}
