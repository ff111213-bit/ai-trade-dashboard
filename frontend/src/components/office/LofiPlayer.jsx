/**
 * Lofi Player — embeds YouTube IFrame API for real audio playback
 * No API key needed — uses YouTube's public embed player
 */
import { useEffect, useRef, useState, useCallback } from 'react'

const TRACKS = [
  { ytId: 'jfKfPfyJRdk', title: 'Pixel Rain',       artist: 'Lofi Girl Radio',      genre: '24/7 LIVE' },
  { ytId: 'rUxyKA_-grg', title: 'Trading Hours',    artist: 'Lofi Study Beats',     genre: '1 hr mix'  },
  { ytId: '5qap5aO4i9A', title: 'Green Candles',    artist: 'Chillhop Music',       genre: '2 hr mix'  },
  { ytId: 'lTRiuFIWV54', title: 'Late Night Coding',artist: 'Coffee Shop Radio',    genre: '24/7 LIVE' },
  { ytId: 'DWcJFNfaw9c', title: 'Bull Market Chill',artist: 'Lofi Hip Hop Radio',   genre: '24/7 LIVE' },
]

let _ytReady = false
const _readyCbs = []

function loadYTApi() {
  if (_ytReady || document.querySelector('script[src*="youtube.com/iframe_api"]')) return
  const s = document.createElement('script')
  s.src = 'https://www.youtube.com/iframe_api'
  document.head.appendChild(s)
}

window.onYouTubeIframeAPIReady = () => {
  _ytReady = true
  _readyCbs.forEach(cb => cb())
  _readyCbs.length = 0
}

function onYTReady(cb) {
  if (_ytReady) cb()
  else _readyCbs.push(cb)
}

export default function LofiPlayer() {
  const containerRef  = useRef(null)
  const playerRef     = useRef(null)
  const [playing,   setPlaying]   = useState(false)
  const [trackIdx,  setTrackIdx]  = useState(0)
  const [volume,    setVolume]    = useState(40)
  const [loading,   setLoading]   = useState(false)
  const [elapsed,   setElapsed]   = useState(0)
  const timerRef = useRef(null)

  const track = TRACKS[trackIdx]

  // Init player
  useEffect(() => {
    loadYTApi()
    onYTReady(() => {
      if (!containerRef.current || playerRef.current) return
      playerRef.current = new window.YT.Player(containerRef.current, {
        height: '1', width: '1',
        videoId: track.ytId,
        playerVars: { autoplay: 0, controls: 0, playsinline: 1, origin: window.location.origin },
        events: {
          onReady: (e) => { e.target.setVolume(volume); setLoading(false) },
          onStateChange: (e) => {
            const S = window.YT.PlayerState
            if (e.data === S.PLAYING)  { setPlaying(true);  setLoading(false) }
            if (e.data === S.PAUSED)   { setPlaying(false) }
            if (e.data === S.BUFFERING){ setLoading(true)  }
            if (e.data === S.ENDED)    { next() }
          },
        },
      })
    })
    return () => clearInterval(timerRef.current)
  }, []) // eslint-disable-line

  // Elapsed timer
  useEffect(() => {
    clearInterval(timerRef.current)
    if (playing) {
      timerRef.current = setInterval(() => {
        const t = playerRef.current?.getCurrentTime?.() ?? 0
        setElapsed(Math.floor(t))
      }, 1000)
    }
    return () => clearInterval(timerRef.current)
  }, [playing])

  const togglePlay = useCallback(() => {
    if (!playerRef.current) return
    if (playing) { playerRef.current.pauseVideo() }
    else { setLoading(true); playerRef.current.playVideo() }
  }, [playing])

  const next = useCallback(() => {
    const idx = (trackIdx + 1) % TRACKS.length
    setTrackIdx(idx); setElapsed(0)
    playerRef.current?.loadVideoById(TRACKS[idx].ytId)
    setPlaying(false); setLoading(true)
  }, [trackIdx])

  const prev = useCallback(() => {
    const idx = (trackIdx - 1 + TRACKS.length) % TRACKS.length
    setTrackIdx(idx); setElapsed(0)
    playerRef.current?.loadVideoById(TRACKS[idx].ytId)
    setPlaying(false); setLoading(true)
  }, [trackIdx])

  const handleVolume = (v) => {
    setVolume(v)
    playerRef.current?.setVolume(v)
  }

  const fmtTime = (s) => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`

  return (
    <div className="flex flex-col h-full p-3 gap-2 select-none">
      {/* Hidden YouTube player mount point */}
      <div ref={containerRef} style={{ position:'absolute', width:1, height:1, opacity:0, pointerEvents:'none' }} />

      {/* Header */}
      <div className="flex items-center gap-1.5">
        <span className={`text-sm ${playing ? 'text-px-green animate-pulse' : 'text-px-muted'}`}>♪</span>
        <span className="text-[10px] uppercase tracking-widest text-px-muted">Lofi Beats</span>
        {loading && <span className="text-[9px] text-px-yellow animate-pulse">loading...</span>}
      </div>

      {/* Track info */}
      <div className="flex-1 flex flex-col justify-center gap-0.5">
        <p className="text-xs font-bold text-px-text truncate">{track.title}</p>
        <p className="text-[10px] text-px-muted truncate">{track.artist}</p>
        <span className="text-[8px] px-1 py-0.5 rounded bg-px-green/10 text-px-green border border-px-green/20 self-start mt-0.5">
          {track.genre}
        </span>
      </div>

      {/* Progress bar (live = wave animation, vod = real progress) */}
      <div>
        {track.genre.includes('LIVE') ? (
          <div className="flex items-center gap-1 mb-1">
            <div className="flex gap-0.5 items-end h-3">
              {[3,5,4,6,3,5,2,4].map((h,i) => (
                <div key={i} className="w-1 bg-px-green rounded-full"
                     style={{ height: `${playing ? h : 2}px`, transition: `height ${0.2+i*0.05}s`, animationDelay:`${i*0.1}s` }} />
              ))}
            </div>
            <span className="text-[9px] text-px-red font-bold">● LIVE</span>
          </div>
        ) : (
          <div>
            <div className="w-full h-1 bg-px-border rounded-full overflow-hidden mb-1">
              <div className="h-full bg-px-green rounded-full transition-all duration-1000"
                   style={{ width: elapsed > 0 ? `${Math.min(100, (elapsed/3600)*100)}%` : '0%' }} />
            </div>
            <span className="text-[9px] text-px-muted tabular-nums">{fmtTime(elapsed)}</span>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <button onClick={prev} className="text-px-muted hover:text-px-text text-sm transition-colors">⏮</button>
        <button
          onClick={togglePlay}
          disabled={loading}
          className="w-8 h-8 rounded bg-px-green/15 border border-px-green/30 text-px-green hover:bg-px-green/25 transition-colors flex items-center justify-center text-base disabled:opacity-50"
        >
          {loading ? '⟳' : playing ? '⏸' : '▶'}
        </button>
        <button onClick={next} className="text-px-muted hover:text-px-text text-sm transition-colors">⏭</button>
      </div>

      {/* Volume */}
      <div className="flex items-center gap-2">
        <span className="text-[10px] text-px-muted">🔈</span>
        <input
          type="range" min="0" max="100" value={volume}
          onChange={(e) => handleVolume(+e.target.value)}
          className="flex-1 h-1 accent-green-400 cursor-pointer"
        />
        <span className="text-[9px] text-px-muted tabular-nums w-5">{volume}</span>
      </div>

      {/* Track list */}
      <div className="border-t border-px-border pt-2 space-y-1">
        {TRACKS.map((t, i) => (
          <button key={t.ytId} onClick={() => {
            setTrackIdx(i); setElapsed(0)
            playerRef.current?.loadVideoById(t.ytId)
            setPlaying(false); setLoading(true)
          }}
            className={`w-full text-left text-[9px] px-1.5 py-0.5 rounded truncate transition-colors ${
              i === trackIdx ? 'text-px-green bg-px-green/10' : 'text-px-muted hover:text-px-text'
            }`}>
            {i === trackIdx && (playing ? '♪ ' : '▶ ')}{t.title}
          </button>
        ))}
      </div>
    </div>
  )
}
