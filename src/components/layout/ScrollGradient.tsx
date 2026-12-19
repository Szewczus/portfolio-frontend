import { useEffect, useRef } from 'react'

// Same pink and blue as WaveParticles. `peak` is the scroll progress (0–1) where the layer is strongest.
const LAYERS = [
    {
        peak: 0.35,
        className: 'bg-linear-to-b from-[rgb(236,72,153)]/40 via-[rgb(236,72,153)]/25 to-[rgb(236,72,153)]/25',
    },
    {
        peak: 0.7,
        className: 'bg-linear-to-b from-[rgb(236,72,153)]/35 via-[rgb(236,72,153)]/15 to-[rgb(56,132,255)]/35',
    },
    {
        peak: 1,
        className: 'bg-linear-to-b from-[rgb(56,132,255)]/20 via-[rgb(56,132,255)]/25 to-[rgb(56,132,255)]/40',
    },
]
const FADE_DISTANCE = 0.35

/** Page background that stays clear at the top and shifts from pink to blue while scrolling down. */
export function ScrollGradient() {
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const container = containerRef.current
        if (!container) return
        let frameId = 0

        const update = () => {
            const root = document.documentElement
            const scrollable = root.scrollHeight - root.clientHeight
            const progress = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0

            LAYERS.forEach(({ peak }, index) => {
                const layer = container.children[index] as HTMLElement
                const opacity = Math.max(0, 1 - Math.abs(progress - peak) / FADE_DISTANCE)
                layer.style.opacity = opacity.toFixed(3)
            })
        }

        const schedule = () => {
            cancelAnimationFrame(frameId)
            frameId = requestAnimationFrame(update)
        }

        schedule()
        window.addEventListener('scroll', schedule, { passive: true })
        // The page grows when API data arrives, which changes the scroll progress.
        const observer = new ResizeObserver(schedule)
        observer.observe(document.body)

        return () => {
            cancelAnimationFrame(frameId)
            window.removeEventListener('scroll', schedule)
            observer.disconnect()
        }
    }, [])

    return (
        <div ref={containerRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 opacity-70 dark:opacity-100">
            {LAYERS.map(({ peak, className }) => (
                <div
                    key={peak}
                    className={`absolute inset-0 opacity-0 transition-opacity duration-500 ease-out motion-reduce:transition-none ${className}`}
                />
            ))}
        </div>
    )
}
