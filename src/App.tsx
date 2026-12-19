import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ThemeToggle } from '@/theme/ThemeToggle'
import { ScrollGradient } from '@/components/layout/ScrollGradient'
import { WaveParticles } from '@/components/layout/WaveParticles'
import { CertificateList } from '@/components/sections/CertificateList'
import { ContactForm } from '@/components/sections/ContactForm'
import { ContactLinks } from '@/components/sections/ContactLinks'
import { ExperienceList } from '@/components/sections/ExperienceList'
import { SkillList } from '@/components/sections/SkillList'
import profileImg from '@/assets/img.png'
import cvFile from '@/assets/Ewa_Wieleba.pdf'

function App() {
    return (
        <div className="relative isolate min-h-screen bg-background text-foreground">
            <ScrollGradient />
            {/* NAVBAR */}
            <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
                <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                    <a href="#" className="flex items-center gap-3 font-semibold">
                        <img src={profileImg} alt="" className="size-10 rounded-full object-cover" />
                        Ewa Wieleba
                    </a>
                    <div className="flex items-center gap-6 text-sm">
                        <a href="#about" className="hidden md:inline hover:text-primary">About</a>
                        <a href="#skills" className="hidden md:inline hover:text-primary">Skills</a>
                        <a href="#experience" className="hidden md:inline hover:text-primary">Experience</a>
                        <a href="#contact" className="hidden md:inline hover:text-primary">Contact</a>
                        <span>[PL | EN]</span>
                        <ThemeToggle />
                    </div>
                </nav>
            </header>

            {/* HERO */}
            <section className="relative isolate overflow-hidden">
                <WaveParticles />
                <div className="absolute inset-0 -z-10 bg-gradient-to-l from-background via-background/70 to-transparent mask-b-from-80%" />

                <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-[1fr_auto] md:items-start md:pt-44 md:pb-32">
                    <div>
                        <p className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-400/15 px-3 py-1 text-sm text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300">
                            <span className="size-2 rounded-full bg-amber-500 dark:bg-amber-400" />
                            Available for B2B projects
                        </p>
                        <h1 className="mt-6 text-4xl font-bold md:text-6xl">Senior Java Developer</h1>
                        <p className="mt-4 text-lg text-muted-foreground">Spring Boot · Kafka · React · AWS</p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <a href="#contact" className={cn(buttonVariants(), 'bg-amber-400 text-slate-950 hover:bg-amber-300')}>
                                Contact me
                            </a>
                            <a href={cvFile} download="Ewa_Wieleba.pdf" className={cn(buttonVariants({ variant: 'outline' }))}>
                                Download CV
                            </a>
                        </div>
                    </div>
                    <div className="relative isolate order-first mx-auto w-fit md:order-last md:mt-16">
                        {/* soft glow behind the frame */}
                        <div
                            aria-hidden="true"
                            className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-[rgb(212,175,55)] via-[rgb(236,72,153)] to-[rgb(56,132,255)] opacity-20 blur-2xl dark:opacity-25"
                        />
                        {/* gradient frame */}
                        <div className="rounded-3xl bg-gradient-to-br from-[rgb(212,175,55)]/60 via-[rgb(236,72,153)]/60 to-[rgb(56,132,255)]/60 p-[3px] shadow-xl">
                            <div className="rounded-[calc(1.5rem-3px)] bg-background p-1.5">
                                <img
                                    src={profileImg}
                                    alt="Ewa Wieleba"
                                    className="size-48 rounded-2xl object-cover md:size-80 dark:brightness-90"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <main className="mx-auto max-w-6xl px-6">
                {/* ABOUT */}
                <section id="about" className="py-16">
                    <h2 className="text-2xl font-semibold">About</h2>
                    <p className="mt-4 max-w-3xl text-muted-foreground">
                        [Short summary – 2–3 sentences from CV: Java developer building backend systems
                        for banking and financial services...]
                    </p>
                    <div className="mt-8 grid gap-6 md:grid-cols-3">
                        <div className="rounded-xl border p-6">
                            <p className="text-3xl font-bold">5+ years</p>
                            <p className="mt-1 text-sm text-muted-foreground">commercial experience</p>
                        </div>
                        <div className="rounded-xl border p-6">
                            <p className="text-3xl font-bold">Banking</p>
                            <p className="mt-1 text-sm text-muted-foreground">& financial services</p>
                        </div>
                        <div className="rounded-xl border p-6">
                            <p className="text-3xl font-bold">AWS</p>
                            <p className="mt-1 text-sm text-muted-foreground">certified</p>
                        </div>
                    </div>
                </section>

                {/* SKILLS */}
                <section id="skills" className="py-16">
                    <h2 className="text-2xl font-semibold">Skills</h2>
                    <div className="mt-8">
                        <SkillList />
                    </div>
                </section>

                {/* EXPERIENCE */}
                <section id="experience" className="py-16">
                    <h2 className="text-2xl font-semibold">Experience</h2>
                    <div className="mt-8">
                        <ExperienceList />
                    </div>
                </section>

                {/* CERTIFICATIONS */}
                <section className="py-16">
                    <h2 className="text-2xl font-semibold">Certifications</h2>
                    <div className="mt-8">
                        <CertificateList />
                    </div>
                </section>

                {/* CONTACT */}
                <section id="contact" className="py-16">
                    <h2 className="text-2xl font-semibold">Let's work together</h2>
                    <div className="mt-8 grid gap-8 md:grid-cols-2">
                        <ContactForm />
                        <ContactLinks />
                    </div>
                </section>
            </main>

            {/* FOOTER */}
            <footer className="border-t py-8 text-center text-sm text-muted-foreground">
                © 2026 Ewa Wieleba · Built with React + Spring Boot
            </footer>
        </div>
    )
}

export default App