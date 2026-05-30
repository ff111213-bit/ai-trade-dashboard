import { useEffect, useRef, useState, useCallback } from 'react'

export function useWebSocket(url) {
  const [lastMessage, setLastMessage] = useState(null)
  const [connected, setConnected] = useState(false)
  const ws = useRef(null)
  const reconnectTimer = useRef(null)

  const connect = useCallback(() => {
    if (ws.current?.readyState === WebSocket.OPEN) return
    try {
      ws.current = new WebSocket(url)
      ws.current.onopen    = () => setConnected(true)
      ws.current.onclose   = () => {
        setConnected(false)
        reconnectTimer.current = setTimeout(connect, 3000)
      }
      ws.current.onerror   = () => ws.current?.close()
      ws.current.onmessage = (e) => {
        try { setLastMessage(JSON.parse(e.data)) } catch { /* ignore */ }
      }
    } catch { /* backend not running */ }
  }, [url])

  useEffect(() => {
    connect()
    return () => {
      clearTimeout(reconnectTimer.current)
      ws.current?.close()
    }
  }, [connect])

  return { lastMessage, connected }
}
