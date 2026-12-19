import { Icon } from '@iconify/react'

type Contact = { label: string; text: string; icon: string; href?: string }

// Without `href` the tile is plain text that can be selected and copied.
const CONTACTS: Contact[] = [
    { label: 'Email', text: 'ewa.wieleba98@gmail.com', icon: 'lucide:mail' },
    { label: 'LinkedIn', text: 'ewa-wieleba', icon: 'mdi:linkedin', href: 'https://www.linkedin.com/in/ewa-wieleba' },
    { label: 'GitHub', text: 'Szewczus', icon: 'mdi:github', href: 'https://github.com/Szewczus' },
]

const tileClass = 'flex items-center gap-4 rounded-xl border p-4'

export function ContactLinks() {
    return (
        <ul className="grid content-start gap-4">
            {CONTACTS.map(({ label, text, icon, href }) => {
                const content = (
                    <>
                        <Icon icon={icon} className="size-6 shrink-0" aria-hidden="true" />
                        <span className="min-w-0">
                            <span className="block text-sm text-muted-foreground">{label}</span>
                            <span className="block font-medium break-words">{text}</span>
                        </span>
                    </>
                )
                return (
                    <li key={label}>
                        {href ? (
                            <a
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                className={`${tileClass} transition-colors hover:bg-background/60`}
                            >
                                {content}
                            </a>
                        ) : (
                            <div className={tileClass}>{content}</div>
                        )}
                    </li>
                )
            })}
        </ul>
    )
}
