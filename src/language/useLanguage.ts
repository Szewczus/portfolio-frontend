import { useEffect, useState } from 'react'

export type Language = 'pl' | 'en'

function getInitialLanguage(): Language {
    return localStorage.getItem('language') === 'pl' ? 'pl' : 'en'
}

export function useLanguage() {
    const [language, setLanguage] = useState<Language>(getInitialLanguage)

    useEffect(() => {
        document.documentElement.lang = language
        localStorage.setItem('language', language)
    }, [language])

    return { language, setLanguage }
}
