import { Icon } from '@iconify/react'
import { getSkills } from '@/api/skills'
import { useApi } from '@/api/useApi'
import type { Translations } from '@/language/translations'

export function SkillList({ texts }: { texts: Translations['skills'] }) {
    const { data: skills, failed } = useApi(getSkills)

    if (failed) return <p className="text-muted-foreground">{texts.failed}</p>
    if (!skills) return <p className="text-muted-foreground">{texts.loading}</p>
    if (skills.length === 0) return <p className="text-muted-foreground">{texts.empty}</p>

    return (
        <ul className="flex flex-wrap gap-3">
            {skills.map((skill) => (
                <li key={skill.content} className="flex items-center gap-2.5 rounded-xl border px-4 py-3">
                    {skill.icon && <Icon icon={skill.icon} className="size-6 shrink-0" aria-hidden="true" />}
                    {skill.content}
                </li>
            ))}
        </ul>
    )
}
