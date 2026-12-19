import { getCertificates } from '@/api/certificates'
import { useApi } from '@/api/useApi'

export function CertificateList() {
    const { data: certificates, failed } = useApi(getCertificates)

    if (failed) return <p className="text-muted-foreground">Could not load certificates.</p>
    if (!certificates) return <p className="text-muted-foreground">Loading…</p>
    if (certificates.length === 0) return <p className="text-muted-foreground">No certificates yet.</p>

    return (
        <ul className="grid gap-6 md:grid-cols-2">
            {certificates.map((certificate) => (
                <li key={certificate.link} className="rounded-xl border p-6">
                    <p className="font-semibold">{certificate.name}</p>
                    <a
                        href={certificate.link}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-block text-sm text-muted-foreground underline underline-offset-4 hover:text-primary"
                    >
                        {certificate.alt}
                    </a>
                </li>
            ))}
        </ul>
    )
}
