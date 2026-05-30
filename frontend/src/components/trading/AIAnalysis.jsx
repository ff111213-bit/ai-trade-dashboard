/**
 * AI Analysis widget — calls local Ollama (free) for strategy insights
 * ถ้า Ollama ไม่ได้รัน แสดง setup instructions
 */
import { useState, useEffect } from 'react'
import PixelCard from '../common/PixelCard'

export default function AIAnalysis() {
  const [status,   setStatus]   = useState(null)   // { running, models }
  const [analysis, setAnalysis] = useState('')
  const [loading,  setLoading]  = useState(false)
  const [model,    setModel]    = useState('llama3.2')

  useEffect(() => {
    fetch('/api/ai/status').then(r => r.json()).then(d => {
      setStatus(d)
      if (d.models?.length) setModel(d.models[0])
    }).catch(() => setStatus({ running: false, models: [] }))
  }, [])

  async function runAnalysis() {
    setLoading(true)
    setAnalysis('')
    try {
      const r = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model }),
      })
      const d = await r.json()
      setAnalysis(d.analysis ?? 'ไม่ได้รับการวิเคราะห์')
    } catch {
      setAnalysis('⚠️ ไม่สามารถเชื่อมต่อ backend ได้')
    } finally {
      setLoading(false)
    }
  }

  const isRunning = status?.running

  return (
    <PixelCard glow={isRunning ? 'purple' : null}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-base">🧠</span>
          <div>
            <h3 className="text-[10px] uppercase tracking-widest text-px-muted">Claude Architect</h3>
            <p className="text-[9px] text-px-muted">Local AI via Ollama — ฟรี 100%</p>
          </div>
        </div>
        <div className={`flex items-center gap-1.5 text-[9px] px-2 py-0.5 rounded border ${
          isRunning
            ? 'text-px-green border-px-green/30 bg-px-green/10'
            : 'text-px-muted border-px-muted/20'
        }`}>
          <span className={`w-1.5 h-1.5 rounded-full ${isRunning ? 'bg-px-green animate-pulse' : 'bg-px-muted'}`} />
          {status === null ? 'checking...' : isRunning ? 'Ollama Online' : 'Ollama Offline'}
        </div>
      </div>

      {!isRunning ? (
        <div className="space-y-2">
          <p className="text-xs text-px-dim leading-relaxed">
            ติดตั้ง Ollama เพื่อใช้ AI วิเคราะห์ strategy ฟรีบนเครื่องตัวเอง:
          </p>
          <div className="bg-px-surface rounded p-2 font-mono text-[10px] text-px-green space-y-1 border border-px-border">
            <p><span className="text-px-muted"># ติดตั้ง Ollama (ต้องการ Homebrew)</span></p>
            <p>brew install ollama</p>
            <p><span className="text-px-muted"># เริ่ม Ollama service</span></p>
            <p>ollama serve</p>
            <p><span className="text-px-muted"># ดาวน์โหลด model (~2GB, ครั้งเดียว)</span></p>
            <p>ollama pull llama3.2</p>
          </div>
          <p className="text-[9px] text-px-muted">
            หรือรัน <code className="text-px-green">./setup.sh</code> เพื่อทำทุกอย่างอัตโนมัติ
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Model selector */}
          {status.models?.length > 1 && (
            <div className="flex gap-1 flex-wrap">
              {status.models.map(m => (
                <button key={m} onClick={() => setModel(m)}
                  className={`text-[9px] px-2 py-0.5 rounded border transition-all ${
                    model === m
                      ? 'bg-px-purple/20 text-px-purple border-px-purple/30'
                      : 'text-px-muted border-px-muted/20 hover:border-px-muted/40'
                  }`}>
                  {m}
                </button>
              ))}
            </div>
          )}

          {/* Analyze button */}
          <button
            onClick={runAnalysis}
            disabled={loading}
            className="w-full px-btn-cyan disabled:opacity-50 disabled:cursor-wait py-2 text-xs font-bold"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="animate-spin">⟳</span> กำลังวิเคราะห์...
              </span>
            ) : '🔍 วิเคราะห์ Strategy ตอนนี้'}
          </button>

          {/* Analysis result */}
          {analysis && (
            <div className="bg-px-surface border border-px-purple/20 rounded p-3">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[9px] text-px-purple uppercase tracking-wider">Claude Architect Analysis</span>
                <span className="text-[8px] text-px-muted">via {model}</span>
              </div>
              <pre className="text-[10px] text-px-dim leading-relaxed whitespace-pre-wrap font-mono">
                {analysis}
              </pre>
            </div>
          )}
        </div>
      )}
    </PixelCard>
  )
}
