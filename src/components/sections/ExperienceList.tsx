import { getExperiences } from '@/api/experiences'
import { useApi } from '@/api/useApi'

// The API sends plain dates, so format them in UTC to avoid shifting to the previous month.
const monthFormat = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' })

function formatMonth(date: string) {
    return monthFormat.format(new Date(date))
}

export function ExperienceList() {
    const { data: experiences, failed } = useApi(getExperiences)

    if (failed) return <p className="text-muted-foreground">Could not load experience.</p>
    if (!experiences) return <p className="text-muted-foreground">Loading…</p>
    if (experiences.length === 0) return <p className="text-muted-foreground">No experience yet.</p>

    return (
        <ul className="grid gap-6">
            {experiences.map((experience) => (
                <li key={`${experience.companyName}-${experience.startDate}`} className="rounded-xl border p-6">
                    <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                        <h3 className="text-lg font-semibold">
                            {experience.position} · {experience.companyName}
                        </h3>
                        <p className="shrink-0 text-sm text-muted-foreground">
                            {formatMonth(experience.startDate)} –{' '}
                            {experience.endDate ? formatMonth(experience.endDate) : 'Present'}
                        </p>
                    </div>
                    <p className="mt-3 text-muted-foreground">{experience.projectDescription}</p>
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
