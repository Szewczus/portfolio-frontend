import { useCallback } from 'react'
import { getExperiences } from '@/api/experiences'
import { useApi } from '@/api/useApi'
import type { Translations } from '@/language/translations'
import type { Language } from '@/language/useLanguage'

// The API sends plain dates, so format them in UTC to avoid shifting to the previous month.
function formatMonth(date: string, language: Language) {
    return new Date(date).toLocaleDateString(language, { month: 'short', year: 'numeric', timeZone: 'UTC' })
}

type Props = { language: Language; texts: Translations['experience'] }

export function ExperienceList({ language, texts }: Props) {
    const load = useCallback((signal: AbortSignal) => getExperiences(language, signal), [language])
    const { data: experiences, failed } = useApi(load)

    if (failed) return <p className="text-muted-foreground">{texts.failed}</p>
    if (!experiences) return <p className="text-muted-foreground">{texts.loading}</p>
    if (experiences.length === 0) return <p className="text-muted-foreground">{texts.empty}</p>

    return (
        <ul className="grid gap-6">
            {experiences.map((experience) => (
                <li key={`${experience.companyName}-${experience.startDate}`} className="rounded-xl border p-6">
                    <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                        <h3 className="text-lg font-semibold">
                            {experience.position} · {experience.companyName}
                        </h3>
                        <p className="shrink-0 text-sm text-muted-foreground">
                            {formatMonth(experience.startDate, language)} –{' '}
                            {experience.endDate ? formatMonth(experience.endDate, language) : texts.present}
                        </p>
                    </div>
                    {experience.projectDescription && (
                        <p className="mt-3 text-muted-foreground">{experience.projectDescription}</p>
                    )}
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm">
                        {experience.items.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </li>
            ))}
        </ul>
    )
}
