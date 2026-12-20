import { useEffect, useState } from 'react'

/**
 * Loads data on mount and again whenever `load` changes; the previous data stays visible meanwhile.
 * Pass a stable function: one defined outside the component or wrapped in useCallback.
 */
export function useApi<T>(load: (signal: AbortSignal) => Promise<T>) {
    const [data, setData] = useState<T | null>(null)
    const [failed, setFailed] = useState(false)

    useEffect(() => {
        const controller = new AbortController()

        load(controller.signal)
            .then((result) => {
                if (controller.signal.aborted) return
                setData(result)
                setFailed(false)
            })
            .catch((error: unknown) => {
                if (controller.signal.aborted) return
                console.error(error)
                setFailed(true)
            })

        return () => controller.abort()
    }, [load])

    return { data, failed }
}
