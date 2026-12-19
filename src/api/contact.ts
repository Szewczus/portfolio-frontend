export type ContactMessage = {
    emailAddressFrom: string
    name: string
    surname: string
    content: string
}

export async function sendContactMessage(message: ContactMessage): Promise<void> {
    const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(message),
    })
    if (!response.ok) throw new Error(`POST /api/contact failed: ${response.status}`)
}
