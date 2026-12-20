import type { Language } from '@/language/useLanguage'

const LANGUAGES: { value: Language; label: string; name: string }[] = [
    { value: 'pl', label: 'PL', name: 'Polski' },
    { value: 'en', label: 'EN', name: 'English' },
]

type Props = { label: string; language: Language; onChange: (language: Language) => void }

export function LanguageToggle({ label: groupLabel, language, onChange }: Props) {
    return (
        <div role="group" aria-label={groupLabel} className="flex rounded-lg border p-0.5">
            {LANGUAGES.map(({ value, label, name }) => (
                <button
                    key={value}
                    type="button"
                    lang={value}
                    aria-label={name}
                    aria-pressed={language === value}
                    onClick={() => onChange(value)}
                    className="cursor-pointer rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-foreground aria-pressed:text-background"
                >
                    {label}
                </button>
            ))}
        </div>
    )
}
