import { useEffect, useState } from 'react'

/** Loads data once on mount. Pass a function defined outside the component, so it stays the same between renders. */
export function useApi<T>(load: (signal: AbortSignal) => Promise<T>) {
    const [data, setData] = useState<T | null>(null)
    const [failed, setFailed] = useState(false)

    useEffect(() => {
        const controller = new AbortController()

        load(controller.signal)
            .then(setData)
            .catch((error: unknown) => {
                if (controller.signal.aborted) return
                console.error(error)
                setFailed(true)
            })

        return () => controller.abort()
    }, [load])

    return { data, failed }
}
