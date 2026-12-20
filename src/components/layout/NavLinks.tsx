import { useActiveSection } from '@/components/layout/useActiveSection'
import type { Translations } from '@/language/translations'

const SECTIONS = ['about', 'skills', 'experience', 'contact'] as const

const GRADIENT = 'from-[rgb(212,175,55)] via-[rgb(236,72,153)] to-[rgb(56,132,255)]'

// The light theme needs a darker gold for the text to stay readable.
const ACTIVE_TEXT = 'font-bold'

export function NavLinks({ texts }: { texts: Translations['nav'] }) {
    const { active, select } = useActiveSection(SECTIONS)

    return SECTIONS.map((id) => (
        <a
            key={id}
            href={`#${id}`}
            onClick={() => select(id)}
            aria-current={active === id ? 'location' : undefined}
            className={`group relative isolate hidden text-center transition-[color,font-weight] duration-500 motion-reduce:transition-none md:inline-grid ${active === id ? ACTIVE_TEXT : 'hover:text-primary'}`}
        >
            {texts[id]}
            {/* invisible bold copy: keeps the width, so the menu does not move when the text gets bold */}
            <span aria-hidden="true" className="invisible h-0 overflow-hidden font-bold">
                {texts[id]}
            </span>
            {/* underline growing from the left */}
            <span
                aria-hidden="true"
                className={`absolute inset-x-0 -bottom-1.5 h-0.5 origin-left scale-x-0 rounded-full bg-linear-to-r ${GRADIENT} transition-transform duration-500 ease-out group-aria-[current]:scale-x-100 motion-reduce:transition-none`}
            />
        </a>
    ))
}
