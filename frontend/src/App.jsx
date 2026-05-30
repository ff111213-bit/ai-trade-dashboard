import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Dashboard from './pages/Dashboard'
import AIAgents from './pages/AIAgents'
import XAUAccount from './pages/XAUAccount'
import Affiliate from './pages/Affiliate'
import Journal from './pages/Journal'
import { useWebSocket } from './hooks/useWebSocket'

// Full-screen routes — no max-width container, no padding
const FULLSCREEN_ROUTES = ['/agents']

function AppContent({ tick, connected }) {
  const location = useLocation()
  const isFullscreen = FULLSCREEN_ROUTES.includes(location.pathname)

  const routes = (
    <Routes>
      <Route path="/"          element={<Dashboard tick={tick} connected={connected} />} />
      <Route path="/agents"    element={<AIAgents />} />
      <Route path="/xau"       element={<XAUAccount />} />
      <Route path="/journal"   element={<Journal />} />
      <Route path="/affiliate" element={<Affiliate />} />
    </Routes>
  )

  return (
    <main className="pt-12 min-h-screen">
      {isFullscreen
        ? routes
        : <div className="max-w-7xl mx-auto px-4 py-6">{routes}</div>
      }
    </main>
  )
}

export default function App() {
  const { lastMessage, connected } = useWebSocket('ws://localhost:8000/ws')
  const [tick, setTick] = useState(null)

  useEffect(() => {
    if (lastMessage?.type === 'tick') setTick(lastMessage)
  }, [lastMessage])

  return (
    <BrowserRouter>
      <Navbar tick={connected ? tick : null} />
      <AppContent tick={tick} connected={connected} />
    </BrowserRouter>
  )
}
