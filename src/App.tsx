import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/theme/ThemeToggle'
import { WaveParticles } from '@/components/layout/WaveParticles'

function App() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* NAVBAR */}
            <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
                <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                    <a href="#" className="font-semibold">Ewa Wieleba</a>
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
            <section className="relative isolate overflow-hidden bg-slate-50 dark:bg-slate-950">
                <WaveParticles />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-slate-50/70 to-transparent dark:from-slate-950 dark:via-slate-950/70" />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />

                <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-[1fr_auto] md:py-32">
                    <div>
                        <p className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-400/15 px-3 py-1 text-sm text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300">
                            <span className="size-2 rounded-full bg-amber-500 dark:bg-amber-400" />
                            Available for B2B projects
                        </p>
                        <h1 className="mt-6 text-4xl font-bold text-slate-900 md:text-6xl dark:text-white">
                            Senior Java Developer
                        </h1>
                        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
                            Spring Boot · Kafka · React · AWS
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Button className="bg-amber-400 text-slate-950 hover:bg-amber-300">Contact me</Button>
                            <Button
                                variant="outline"
                                className="border-slate-300 bg-transparent text-slate-900 hover:bg-slate-900/5 dark:border-white/30 dark:text-white dark:hover:bg-white/10 dark:hover:text-white"
                            >
                                Download CV
                            </Button>
                        </div>
                    </div>

                    <img
                        src="/profile.jpg"
                        alt="Ewa Wieleba"
                        className="order-first mx-auto size-48 rounded-2xl object-cover shadow-2xl ring-1 ring-black/5 md:order-last md:size-80 dark:ring-white/10"
                    />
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
                    <div className="mt-8">[SkillGroup list – loop from API]</div>
                </section>

                {/* EXPERIENCE */}
                <section id="experience" className="py-16">
                    <h2 className="text-2xl font-semibold">Experience</h2>
                    <div className="mt-8">[ExperienceCard list – loop from API]</div>
                </section>

                {/* CERTIFICATIONS */}
                <section className="py-16">
                    <h2 className="text-2xl font-semibold">Certifications</h2>
                    <div className="mt-8">[CertificationCard list – loop from API]</div>
                </section>

                {/* CONTACT */}
                <section id="contact" className="py-16">
                    <h2 className="text-2xl font-semibold">Let's work together</h2>
                    <div className="mt-8 grid gap-8 md:grid-cols-2">
                        <div className="rounded-xl border p-6">[ContactForm]</div>
                        <div>[Email · LinkedIn · GitHub]</div>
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