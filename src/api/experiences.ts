import type { Language } from '@/language/useLanguage'

export type Experience = {
    companyName: string
    position: string
    /** ISO date, e.g. 2026-01-01 */
    startDate: string
    /** null or missing means the job is ongoing */
    endDate?: string | null
    projectDescription: string
    items: string[]
}

export async function getExperiences(language: Language, signal?: AbortSignal): Promise<Experience[]> {
    const response = await fetch(`/api/experiences?lang=${language}`, { signal })
    if (!response.ok) throw new Error(`GET /api/experiences failed: ${response.status}`)
    return response.json()
}
