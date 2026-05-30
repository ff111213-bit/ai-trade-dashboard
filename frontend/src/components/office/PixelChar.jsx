// Pixel-art humanoid character rendered in SVG (40×56 units)
// Each "pixel" ≈ 4 SVG units — image-rendering: pixelated keeps hard edges

const SKIN = '#f8c99a'
const DARK = '#0d1117'

export default function PixelChar({ color = '#00ff88', status = 'idle', scale = 1 }) {
  const w = Math.round(40 * scale)
  const h = Math.round(56 * scale)
  const isActive = ['working', 'thinking', 'scanning'].includes(status)

  return (
    <svg
      width={w} height={h}
      viewBox="0 0 40 56"
      style={{ imageRendering: 'pixelated', display: 'block' }}
      className={isActive ? 'animate-[bob_1.6s_ease-in-out_infinite]' : ''}
    >
      {/* ── Hair ── */}
      <rect x="10" y="0"  width="20" height="4" fill={color} />
      <rect x="6"  y="4"  width="28" height="4" fill={color} />

      {/* ── Face ── */}
      <rect x="6"  y="8"  width="28" height="14" fill={SKIN} />
      {/* ears */}
      <rect x="2"  y="10" width="4"  height="6"  fill={SKIN} />
      <rect x="34" y="10" width="4"  height="6"  fill={SKIN} />

      {/* ── Eyes ── */}
      <rect x="8"  y="11" width="5"  height="4"  fill={DARK} />
      <rect x="27" y="11" width="5"  height="4"  fill={DARK} />
      {/* shine */}
      <rect x="9"  y="12" width="2"  height="2"  fill="white" />
      <rect x="28" y="12" width="2"  height="2"  fill="white" />

      {/* ── Mouth ── */}
      {status === 'stopped' ? (
        <rect x="14" y="19" width="12" height="2" fill="#666" />
      ) : (
        <rect x="13" y="19" width="14" height="2" fill="#c0745a" />
      )}

      {/* ── Neck ── */}
      <rect x="15" y="22" width="10" height="4" fill={SKIN} />

      {/* ── Shirt / Body ── */}
      <rect x="4"  y="26" width="32" height="14" fill={color} />
      {/* arms */}
      <rect x="0"  y="26" width="4"  height="10" fill={color} />
      <rect x="36" y="26" width="4"  height="10" fill={color} />
      {/* hands */}
      <rect x="0"  y="36" width="4"  height="4"  fill={SKIN} />
      <rect x="36" y="36" width="4"  height="4"  fill={SKIN} />

      {/* ── Pants ── */}
      <rect x="5"  y="40" width="12" height="16" fill="#1e2d4a" />
      <rect x="23" y="40" width="12" height="16" fill="#1e2d4a" />

      {/* ── Shoes ── */}
      <rect x="2"  y="52" width="15" height="4"  fill={DARK} />
      <rect x="23" y="52" width="15" height="4"  fill={DARK} />
    </svg>
  )
}
