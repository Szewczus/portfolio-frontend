import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Translations } from '@/language/translations'
import { useTheme } from '@/theme/useTheme'

export function ThemeToggle({ texts }: { texts: Translations['nav'] }) {
    const { theme, toggleTheme } = useTheme()

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? texts.lightMode : texts.darkMode}
        >
            {theme === 'dark' ? <Sun /> : <Moon />}
        </Button>
    )
}