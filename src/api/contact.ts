export type ContactMessage = {
    emailAddressFrom: string
    name: string
    surname: string
    content: string
    /** Honypot: people never see this field, so only bots fill it in. */
    website: string
}

export type ContactResult = 'sent' | 'duplicate' | 'limited' | 'invalid'

// Responses the sender should get a specific explanation for. Anything else is an unexpected failure.
const resultByStatus: Record<number, ContactResult> = {
    400: 'invalid',
    409: 'duplicate',
    429: 'limited',
}

export async function sendContactMessage(message: ContactMessage): Promise<ContactResult> {
    const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(message),
    })
    if (response.ok) return 'sent'

    const result = resultByStatus[response.status]
    if (!result) throw new Error(`POST /api/contact failed: ${response.status}`)
    return result
}
