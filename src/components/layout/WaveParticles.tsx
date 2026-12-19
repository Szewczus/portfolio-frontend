import { useEffect, useRef } from 'react'

const GOLD = [212, 175, 55]
const PINK = [236, 72, 153]
const BLUE = [56, 132, 255]
const COLORS = [PINK, BLUE, GOLD]

export function WaveParticles() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
        let width = 0
        let height = 0
        let frameId = 0
        let time = 0
        let isDark = document.documentElement.classList.contains('dark')

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2)
            width = canvas.clientWidth
            height = canvas.clientHeight
            canvas.width = width * dpr
            canvas.height = height * dpr
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        }

        const draw = () => {
            ctx.clearRect(0, 0, width, height)
            ctx.globalCompositeOperation = isDark ? 'lighter' : 'source-over'
            const layers = 8
            const spacing = 16

            for (let l = 0; l < layers; l++) {
                const color = COLORS[l % COLORS.length]
                const amp = 10 + l * 3

                for (let x = 0; x <= width; x += spacing) {
                    const progress = x / width
                    const top = height * 0.5
                    const sCurve = Math.sin(progress * Math.PI * 2) * height * 0.04
                    const baseY = top + sCurve + (l - layers / 2) * 32

                    const y =
                        baseY +
                        Math.sin(x * 0.008 + time * 0.6 + l) * amp +
                        Math.sin(x * 0.02 - time * 0.9 + l * 2) * amp * 0.3
                    const shimmer = (Math.sin(x * 0.05 + time * 2 + l) + 1) / 2
                    const alpha = isDark ? 0.15 + shimmer * 0.55 : 0.3 + shimmer * 0.6
                    const radius = 1.5 + shimmer * 2.5

                    ctx.fillStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`
                    ctx.beginPath()
                    ctx.arc(x, y, radius, 0, Math.PI * 2)
                    ctx.fill()
                }
            }
            ctx.globalCompositeOperation = 'source-over'
        }

        const loop = () => {
            time += 0.016
            draw()
            frameId = requestAnimationFrame(loop)
        }

        const start = () => {
            cancelAnimationFrame(frameId)
            if (reduceMotion.matches) draw()
            else frameId = requestAnimationFrame(loop)
        }

        resize()
        start()

        const observer = new ResizeObserver(() => {
            resize()
            if (reduceMotion.matches) draw()
        })
        observer.observe(canvas)

        const themeObserver = new MutationObserver(() => {
            isDark = document.documentElement.classList.contains('dark')
            if (reduceMotion.matches) draw()
        })
        themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

        reduceMotion.addEventListener('change', start)

        return () => {
            cancelAnimationFrame(frameId)
            observer.disconnect()
            themeObserver.disconnect()
            reduceMotion.removeEventListener('change', start)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute  inset-0 -z-10 h-full w-full"
        />
    )
}