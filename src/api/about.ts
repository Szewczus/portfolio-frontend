export type About = {
    content_pl: string
    content_en: string
}

export async function getAbout(signal?: AbortSignal): Promise<About[]> {
    const response = await fetch('/api/about', { signal })
    if (!response.ok) throw new Error(`GET /api/about failed: ${response.status}`)
    return response.json()
}
