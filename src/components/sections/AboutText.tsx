import { getAbout } from '@/api/about'
import { useApi } from '@/api/useApi'
import type { Translations } from '@/language/translations'
import type { Language } from '@/language/useLanguage'

type Props = { language: Language; texts: Translations['about'] }

export function AboutText({ language, texts }: Props) {
    const { data: about, failed } = useApi(getAbout)

    if (failed) return <p className="text-muted-foreground">{texts.failed}</p>
    if (!about) return <p className="text-muted-foreground">{texts.loading}</p>
    if (about.length === 0) return <p className="text-muted-foreground">{texts.empty}</p>

    // The API returns both languages at once, so switching needs no new request.
    return (
        <div className="max-w-3xl space-y-4 text-muted-foreground">
            {about.map((paragraph) => (
                <p key={paragraph.content_en}>{language === 'pl' ? paragraph.content_pl : paragraph.content_en}</p>
            ))}
        </div>
    )
}
