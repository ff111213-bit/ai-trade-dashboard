import { useState, useEffect } from 'react'

export function useApi(url, fallback = null, intervalMs = 0) {
  const [data, setData] = useState(fallback)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    const fetch_ = async () => {
      try {
        const res = await fetch(url)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const json = await res.json()
        if (!cancelled) { setData(json); setError(null) }
      } catch (e) {
        if (!cancelled) setError(e.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetch_()
    let timer
    if (intervalMs > 0) timer = setInterval(fetch_, intervalMs)
    return () => { cancelled = true; clearInterval(timer) }
  }, [url, intervalMs])

  return { data, loading, error }
}
