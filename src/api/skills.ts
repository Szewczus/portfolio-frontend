export type Skill = {
    content: string
    /** Iconify icon name, e.g. logos:java */
    icon?: string | null
}

export async function getSkills(signal?: AbortSignal): Promise<Skill[]> {
    const response = await fetch('/api/skills', { signal })
    if (!response.ok) throw new Error(`GET /api/skills failed: ${response.status}`)
    return response.json()
}
