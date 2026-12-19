export type Certificate = {
    name: string
    link: string
    alt: string
}

export async function getCertificates(signal?: AbortSignal): Promise<Certificate[]> {
    const response = await fetch('/api/certificates', { signal })
    if (!response.ok) throw new Error(`GET /api/certificates failed: ${response.status}`)
    return response.json()
}
