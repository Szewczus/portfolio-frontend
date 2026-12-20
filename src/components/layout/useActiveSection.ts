import { useCallback, useEffect, useRef, useState } from 'react'

// Fallback when `scrollend` never fires: the section is already in place or the browser lacks the event.
const LOCK_TIMEOUT_MS = 1000

/**
 * Tracks which section is being viewed. `select` marks a section at once and keeps it marked
 * until the smooth scroll ends, so the highlight does not jump through the sections in between.
 * Pass a constant `ids` array defined outside the component.
 */
export function useActiveSection<Id extends string>(ids: readonly Id[]) {
    const [active, setActive] = useState<Id | null>(null)
    const lockTimer = useRef<number | undefined>(undefined)

    const unlock = useCallback(() => {
        window.clearTimeout(lockTimer.current)
        lockTimer.current = undefined
    }, [])

    const lock = useCallback(() => {
        window.clearTimeout(lockTimer.current)
        lockTimer.current = window.setTimeout(unlock, LOCK_TIMEOUT_MS)
    }, [unlock])

    const select = useCallback(
        (id: Id) => {
            setActive(id)
            lock()
        },
        [lock],
    )

    useEffect(() => {
        const update = () => {
            if (lockTimer.current !== undefined) return lock()

            const root = document.documentElement
            const atBottom = window.scrollY > 0 && window.scrollY + root.clientHeight >= root.scrollHeight - 2
            if (atBottom) return setActive(ids[ids.length - 1])

            const line = root.clientHeight * 0.3
            const current = ids.find((id) => {
                const rect = document.getElementById(id)?.getBoundingClientRect()
                return rect && rect.top <= line && rect.bottom > line
            })
            setActive(current ?? null)
        }

        // Check again at the end: the visitor may have ended up somewhere else than the selected section.
        const finish = () => {
            unlock()
            update()
        }

        window.addEventListener('scroll', update, { passive: true })
        window.addEventListener('scrollend', finish)
        // The visitor took over the scrolling.
        window.addEventListener('wheel', unlock, { passive: true })
        window.addEventListener('touchmove', unlock, { passive: true })
        return () => {
            window.removeEventListener('scroll', update)
            window.removeEventListener('scrollend', finish)
            window.removeEventListener('wheel', unlock)
            window.removeEventListener('touchmove', unlock)
            unlock()
        }
    }, [ids, lock, unlock])

    return { active, select }
}
