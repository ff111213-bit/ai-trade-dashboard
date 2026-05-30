/**
 * Hand-crafted pixel-art character sprites (48×80 SVG, 4-unit pixel grid).
 * Each character is individually designed with unique hair/outfit/accessories.
 */

// ── shared palette ────────────────────────────────────────────────────────────
const SK  = '#f8c99a'   // skin
const SK2 = '#e8a87a'   // skin shadow / ears
const DK  = '#1a0a00'   // dark outline / pupils
const WH  = '#ffffff'   // eye white / highlights
const PT  = '#1e2d4a'   // pants (all chars)
const SH  = '#0d1117'   // shoes / dark fill

// shorthand rect — every shape is on a 4-unit pixel grid
const r = (x, y, w, h, fill) => <rect x={x} y={y} width={w} height={h} fill={fill} />

// ─────────────────────────────────────────────────────────────────────────────
// 1. XAUGOD — Gold Trader  (spiky gold hair, gold suit, tie)
// ─────────────────────────────────────────────────────────────────────────────
export function XAUGODSprite({ scale = 1 }) {
  const H  = '#ffd700'   // gold hair
  const H2 = '#b8960a'   // hair shadow
  const G  = '#e6a800'   // gold suit
  const G2 = '#c8860a'   // suit shadow / lapels
  const TI = '#7c4f08'   // tie

  return (
    <svg width={48*scale} height={80*scale} viewBox="0 0 48 80"
         style={{ imageRendering:'pixelated', shapeRendering:'crispEdges', display:'block' }}>
      {/* ── hair spikes ── */}
      {r(8,  0, 4, 8, H)} {r(16, 0, 4, 8, H)} {r(24, 0, 4, 8, H)} {r(32, 0, 4, 8, H)}
      {r(12, 4, 24, 4, H)}
      {r(8,  8, 32, 4, H)}
      {/* side hair */}
      {r(4,  12, 8, 16, H)} {r(36, 12, 8, 16, H)}
      {r(4,  12, 4, 16, H2)} {r(40, 12, 4, 16, H2)}
      {/* ── face ── */}
      {r(12, 12, 24, 24, SK)}
      {r(8,  16, 4,  8,  SK2)}   {/* left ear */}
      {r(36, 16, 4,  8,  SK2)}   {/* right ear */}
      {/* eyebrows */}
      {r(12, 14, 10, 3, DK)} {r(26, 14, 10, 3, DK)}
      {/* left eye */}
      {r(12, 17, 10, 8, DK)}
      {r(13, 18,  4, 4, WH)} {r(16, 19, 3, 3, DK)} {r(17, 19, 2, 2, H)}
      {/* right eye */}
      {r(26, 17, 10, 8, DK)}
      {r(27, 18,  4, 4, WH)} {r(30, 19, 3, 3, DK)} {r(31, 19, 2, 2, H)}
      {/* nose */}
      {r(22, 27, 4, 3, SK2)}
      {/* mouth — serious flat */}
      {r(16, 31, 16, 3, DK)} {r(17, 32, 14, 2, '#c0745a')}
      {/* ── neck ── */}
      {r(18, 36, 12, 8, SK)}
      {/* ── collar & tie ── */}
      {r(12, 42, 24, 4, G)}
      {r(20, 38,  8, 4, G)}
      {r(21, 40,  6, 4, TI)} {r(20, 44, 8, 16, TI)}
      {r(22, 58,  4, 4, TI)}  {/* tie point */}
      {/* ── suit body ── */}
      {r(8, 44, 32, 16, G)}
      {r(8, 44, 12, 14, G2)}   {/* left lapel */}
      {r(28, 44, 12, 14, G2)}  {/* right lapel */}
      {/* arms */}
      {r(0,  44, 8, 16, G)} {r(40, 44, 8, 16, G)}
      {r(0,  56, 8,  8, SK)} {r(40, 56, 8,  8, SK)}
      {/* ── pants ── */}
      {r(10, 60, 12, 16, PT)} {r(26, 60, 12, 16, PT)}
      {/* ── shoes ── */}
      {r(8,  72, 16, 4, SH)} {r(24, 72, 16, 4, SH)}
      {r(6,  76, 18, 4, SH)} {r(24, 76, 18, 4, SH)}
    </svg>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. UT-SIGNAL — Cyan Analyst (bowl cut, round glasses, headphones, hoodie)
// ─────────────────────────────────────────────────────────────────────────────
export function UTSignalSprite({ scale = 1 }) {
  const H  = '#00b4d8'   // cyan hair
  const H2 = '#0077a8'   // hair shadow
  const B  = '#0a4a5e'   // hoodie body
  const B2 = '#06364a'   // hoodie shadow
  const GL = '#a0d8ef'   // glasses lens
  const GF = '#888'      // glasses frame
  const HP = '#222'      // headphone body
  const HC = H           // headphone cup color

  return (
    <svg width={48*scale} height={80*scale} viewBox="0 0 48 80"
         style={{ imageRendering:'pixelated', shapeRendering:'crispEdges', display:'block' }}>
      {/* ── headphone band ── */}
      {r(12, 0, 24, 4, HP)} {r(8, 4, 32, 4, HP)}
      {r(4,  4,  8, 8, HC)} {r(36, 4, 8, 8, HC)}  {/* ear cups */}
      {/* ── bowl-cut hair ── */}
      {r(12, 4,  24, 4, H)}
      {r(8,  8,  32, 4, H)}
      {r(4,  12, 12, 12, H)}   {/* left side */}
      {r(32, 12, 12, 12, H)}   {/* right side */}
      {r(8,  12, 8,  4,  H2)}  {/* shadow left */}
      {r(32, 12, 8,  4,  H2)}  {/* shadow right */}
      {/* ── face ── */}
      {r(12, 12, 24, 24, SK)}
      {r(8,  16, 4,  8,  SK2)} {r(36, 16, 4, 8, SK2)}
      {/* eyebrows */}
      {r(13, 14, 8, 2, DK)} {r(27, 14, 8, 2, DK)}
      {/* glasses frames */}
      {r(10, 16, 14, 12, GF)} {r(24, 16, 14, 12, GF)}
      {r(11, 17, 12, 10, GL)} {r(25, 17, 12, 10, GL)}
      {/* pupils through glasses */}
      {r(14, 19, 4, 4, DK)} {r(14, 19, 2, 2, WH)}
      {r(28, 19, 4, 4, DK)} {r(28, 19, 2, 2, WH)}
      {/* glasses bridge */}
      {r(22, 19, 4, 4, GF)}
      {/* nose */}
      {r(22, 27, 4, 3, SK2)}
      {/* mouth — slight smile */}
      {r(16, 31, 4, 3, DK)} {r(28, 31, 4, 3, DK)}
      {r(20, 33, 8, 3, DK)}
      {/* ── neck ── */}
      {r(18, 36, 12, 8, SK)}
      {/* ── hoodie ── */}
      {r(8,  42, 32, 20, B)}
      {r(10, 42, 10, 18, B2)} {r(28, 42, 10, 18, B2)}  {/* sides */}
      {/* hoodie pocket */}
      {r(16, 52, 16, 8, B2)}
      {/* arms */}
      {r(0, 44, 8, 16, B)} {r(40, 44, 8, 16, B)}
      {r(0, 56, 8,  8, SK)} {r(40, 56, 8,  8, SK)}
      {/* ── pants ── */}
      {r(10, 62, 12, 14, PT)} {r(26, 62, 12, 14, PT)}
      {/* ── shoes ── */}
      {r(8,  72, 16, 4, H)} {r(24, 72, 16, 4, H)}  {/* cyan sneakers! */}
      {r(6,  76, 18, 4, SH)} {r(24, 76, 18, 4, SH)}
    </svg>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. CLAUDE ARCHITECT — Purple Strategist (side-part, bow tie, pencil, suit)
// ─────────────────────────────────────────────────────────────────────────────
export function ClaudeArchSprite({ scale = 1 }) {
  const H  = '#7c3aed'   // purple hair
  const H2 = '#4c1d95'   // hair dark
  const B  = '#5b21b6'   // purple suit
  const B2 = '#3b0764'   // suit shadow
  const BT = '#c084fc'   // bow tie / accent
  const PC = '#fde68a'   // pencil yellow

  return (
    <svg width={48*scale} height={80*scale} viewBox="0 0 48 80"
         style={{ imageRendering:'pixelated', shapeRendering:'crispEdges', display:'block' }}>
      {/* ── side-parted hair ── */}
      {r(8,  0,  32, 4, H)}
      {r(4,  4,  40, 4, H)}
      {r(4,  8,  40, 4, H)}
      {r(4,  12, 8, 16, H)}   {/* left side */}
      {r(36, 12, 8, 16, H)}   {/* right side */}
      {r(4,  12, 4,  16, H2)} {/* shadow */}
      {/* hair part — right side flat */}
      {r(20, 8,  24, 4, H2)}
      {/* pencil behind ear */}
      {r(40, 8, 4, 28, PC)} {r(40, 32, 4, 4, '#d97706')}
      {/* ── face ── */}
      {r(12, 12, 24, 24, SK)}
      {r(8,  16, 4,  8,  SK2)} {r(36, 16, 4, 8, SK2)}
      {/* eyebrows — arched (intellectual) */}
      {r(12, 14, 4,  2, H2)} {r(16, 13, 6, 2, H2)}
      {r(26, 13, 6,  2, H2)} {r(32, 14, 4, 2, H2)}
      {/* thin glasses */}
      {r(10, 17, 14, 2, DK)} {r(24, 17, 14, 2, DK)}  {/* tops */}
      {r(10, 17, 2, 8, DK)}  {r(22, 17, 2, 8, DK)}    {/* left sides */}
      {r(24, 17, 2, 8, DK)}  {r(36, 17, 2, 8, DK)}    {/* right sides */}
      {r(10, 24, 14, 2, DK)} {r(24, 24, 14, 2, DK)}  {/* bottoms */}
      {r(22, 19, 4,  4, DK)}  {/* bridge */}
      {/* eyes */}
      {r(12, 18, 10, 6, WH)} {r(26, 18, 10, 6, WH)}
      {r(16, 19,  4, 4, H)}  {r(30, 19,  4, 4, H)}   {/* purple iris */}
      {r(18, 20,  2, 2, DK)} {r(32, 20,  2, 2, DK)}   {/* pupil */}
      {r(13, 18,  2, 2, WH)} {r(27, 18,  2, 2, WH)}   {/* shine */}
      {/* nose */}
      {r(22, 27, 4, 3, SK2)}
      {/* mouth — slight smirk */}
      {r(16, 31, 8,  3, DK)} {r(24, 32, 8, 2, DK)}
      {/* ── neck ── */}
      {r(18, 36, 12, 8, SK)}
      {/* ── bow tie ── */}
      {r(18, 42, 12, 4, BT)}
      {r(18, 40,  4, 8, BT)} {r(26, 40, 4, 8, BT)}
      {r(20, 42,  8, 4, '#a855f7')}
      {/* ── suit body ── */}
      {r(8,  44, 32, 18, B)}
      {r(8,  44, 12, 16, B2)}  {/* left lapel */}
      {r(28, 44, 12, 16, B2)}  {/* right lapel */}
      {/* shirt white strip */}
      {r(20, 44,  8, 16, WH)}
      {/* arms */}
      {r(0, 44, 8, 16, B)} {r(40, 44, 8, 16, B)}
      {r(0, 56, 8,  8, SK)} {r(40, 56, 8,  8, SK)}
      {/* ── pants ── */}
      {r(10, 62, 12, 14, PT)} {r(26, 62, 12, 14, PT)}
      {/* ── shoes ── */}
      {r(8,  72, 16, 4, SH)} {r(24, 72, 16, 4, SH)}
      {r(6,  76, 18, 4, SH)} {r(24, 76, 18, 4, SH)}
    </svg>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. RISK GUARD — Red Protector (mohawk, armor vest, badge, stern face)
// ─────────────────────────────────────────────────────────────────────────────
export function RiskGuardSprite({ scale = 1 }) {
  const H  = '#dc2626'   // red hair
  const H2 = '#991b1b'   // hair shadow
  const V  = '#7f1d1d'   // dark red vest
  const V2 = '#450a0a'   // vest shadow
  const BD = '#fbbf24'   // badge gold
  const AR = '#1e3a5f'   // armor detail

  return (
    <svg width={48*scale} height={80*scale} viewBox="0 0 48 80"
         style={{ imageRendering:'pixelated', shapeRendering:'crispEdges', display:'block' }}>
      {/* ── mohawk ── */}
      {r(20, 0,  8,  4, H)}
      {r(20, 4,  8,  4, H)} {r(18, 4, 12, 4, H2)}
      {r(16, 8,  16, 4, H)}
      {/* sides — shaved */}
      {r(4,  12, 8,  16, '#1a1a2e')}
      {r(36, 12, 8,  16, '#1a1a2e')}
      {/* ── face ── */}
      {r(12, 12, 24, 24, SK)}
      {r(8,  16, 4,  8,  SK2)} {r(36, 16, 4, 8, SK2)}
      {/* thick angry eyebrows */}
      {r(12, 14, 12, 4, DK)} {r(24, 14, 12, 4, DK)}
      {r(12, 14,  4, 4, H2)} {r(32, 14,  4, 4, H2)}
      {/* eyes — narrow / stern */}
      {r(12, 18, 12, 6, DK)}
      {r(13, 19,  4, 3, WH)} {r(16, 20, 3, 2, DK)}
      {r(26, 18, 12, 6, DK)}
      {r(27, 19,  4, 3, WH)} {r(30, 20, 3, 2, DK)}
      {/* scar under left eye */}
      {r(13, 24, 8,  2, '#c0745a')}
      {/* nose */}
      {r(22, 27, 4, 3, SK2)}
      {/* mouth — frown */}
      {r(16, 32, 4,  3, DK)} {r(28, 32, 4, 3, DK)}
      {r(20, 30, 8,  3, DK)}
      {/* ── neck ── */}
      {r(18, 36, 12, 8, SK)}
      {/* ── armor vest / collar ── */}
      {r(8,  42, 32, 20, V)}
      {/* shoulder pads */}
      {r(4,  42, 8, 12, AR)} {r(36, 42, 8, 12, AR)}
      {r(6,  44, 4, 8,  '#2a4a7f')} {r(38, 44, 4, 8, '#2a4a7f')}
      {/* vest panels */}
      {r(12, 44, 10, 16, V2)} {r(26, 44, 10, 16, V2)}
      {/* badge */}
      {r(18, 46, 12, 8, BD)} {r(20, 48, 8, 4, V2)}
      {r(21, 49, 6, 2, BD)}  {/* badge text line */}
      {/* arms */}
      {r(0,  44, 8, 16, AR)} {r(40, 44, 8, 16, AR)}
      {r(0,  56, 8,  8, SK)} {r(40, 56, 8,  8, SK)}
      {/* ── pants ── */}
      {r(10, 62, 12, 14, PT)} {r(26, 62, 12, 14, PT)}
      {/* boots (taller shoes) */}
      {r(8,  68, 16, 8, V2)} {r(24, 68, 16, 8, V2)}
      {r(6,  76, 18, 4, SH)} {r(24, 76, 18, 4, SH)}
    </svg>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. AFFILIATE BOT — Cute Robot (metal head, LED eyes, antenna, orange body)
// ─────────────────────────────────────────────────────────────────────────────
export function AffiliateBotSprite({ scale = 1 }) {
  const MT  = '#374151'  // metal dark
  const MT2 = '#6b7280'  // metal mid
  const MT3 = '#9ca3af'  // metal light
  const OR  = '#ea580c'  // orange body
  const OR2 = '#c2410c'  // orange shadow
  const LED = '#fb923c'  // orange LED glow
  const GLD = '#fcd34d'  // gold coin on antenna
  const CRC = '#34d399'  // circuit green

  return (
    <svg width={48*scale} height={80*scale} viewBox="0 0 48 80"
         style={{ imageRendering:'pixelated', shapeRendering:'crispEdges', display:'block' }}>
      {/* ── antenna ── */}
      {r(22, 0,  4,  4, GLD)} {/* coin tip */}
      {r(21, 4,  6,  2, GLD)}
      {r(23, 6,  2,  8, MT2)} {/* antenna pole */}
      {/* ── robot head (square/boxy) ── */}
      {r(8,  12, 32, 4, MT)}   {/* top */}
      {r(4,  16, 40, 24, MT)}  {/* head body */}
      {r(6,  14, 36, 24, MT2)} {/* face plate */}
      {/* head rivets */}
      {r(8,  14, 4, 4, MT3)} {r(36, 14, 4, 4, MT3)}
      {r(8,  34, 4, 4, MT3)} {r(36, 34, 4, 4, MT3)}
      {/* ── LED eyes (big glowing squares) ── */}
      {r(10, 18, 12, 12, LED)} {r(26, 18, 12, 12, LED)}
      {r(10, 18, 12, 12, '#fb923c')}
      {r(12, 20,  8,  8, '#fed7aa')} {r(28, 20, 8, 8, '#fed7aa')}
      {r(14, 22,  4,  4, WH)} {r(30, 22, 4, 4, WH)}
      {r(15, 22,  2,  2, DK)} {r(31, 22, 2, 2, DK)} {/* pupils */}
      {/* LED outline glow effect */}
      {r(9,  17, 14, 14, '#7c2d1240')}
      {/* ── mouth — LED display bars ── */}
      {r(12, 32, 24, 4, MT)}
      {r(13, 33, 4, 2, LED)} {r(19, 33, 4, 2, LED)} {r(25, 33, 4, 2, LED)} {r(31, 33, 4, 2, LED)}
      {/* ── neck joint ── */}
      {r(18, 38, 12, 4, MT2)}
      {r(20, 40,  8, 4, MT)}
      {/* ── robot body ── */}
      {r(6,  44, 36, 18, OR)}
      {r(6,  44, 36,  4, OR2)}  {/* top stripe */}
      {r(6,  58, 36,  4, OR2)}  {/* bottom stripe */}
      {/* chest panel */}
      {r(14, 46, 20, 12, OR2)}
      {r(16, 48,  4,  4, LED)} {r(22, 48, 4, 4, CRC)} {r(28, 48, 4, 4, GLD)}
      {/* circuit lines on body */}
      {r(8,  50, 6, 2, CRC)} {r(34, 50, 6, 2, CRC)}
      {/* ── robot arms ── */}
      {r(0,  44, 6, 16, MT2)} {r(42, 44, 6, 16, MT2)}
      {r(0,  56, 6,  8, MT)}  {r(42, 56, 6,  8, MT)}   {/* hands */}
      {/* arm joints */}
      {r(0,  50, 6, 4, MT3)} {r(42, 50, 6, 4, MT3)}
      {/* ── robot legs ── */}
      {r(10, 62, 12, 14, MT)} {r(26, 62, 12, 14, MT)}
      {r(12, 64,  8, 10, MT2)} {r(28, 64, 8, 10, MT2)}
      {/* ── feet ── */}
      {r(8,  72, 16, 4, MT2)} {r(24, 72, 16, 4, MT2)}
      {r(6,  76, 20, 4, OR2)} {r(24, 76, 20, 4, OR2)}
    </svg>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. JANIE — Green Coordinator (ponytail, smile, green jacket, name badge)
// ─────────────────────────────────────────────────────────────────────────────
export function JanieSprite({ scale = 1 }) {
  const H  = '#059669'   // green hair
  const H2 = '#047857'   // hair dark
  const B  = '#065f46'   // dark green jacket
  const B2 = '#064e3b'   // jacket shadow
  const AC = '#6ee7b7'   // accent / badge
  const BG = '#34d399'   // badge green

  return (
    <svg width={48*scale} height={80*scale} viewBox="0 0 48 80"
         style={{ imageRendering:'pixelated', shapeRendering:'crispEdges', display:'block' }}>
      {/* ── ponytail (sticking up-right) ── */}
      {r(32, 0,  8, 4, H)} {r(36, 4, 8, 8, H)}
      {r(32, 4,  12, 4, H2)}
      {r(36, 8,  8, 4, H)}
      {/* ── main hair ── */}
      {r(8,  4,  32, 4, H)}
      {r(8,  8,  32, 4, H)}
      {r(4,  12, 8, 16, H)}   {/* left */}
      {r(36, 12, 8, 16, H)}
      {r(4,  12, 4, 16, H2)}
      {/* bangs */}
      {r(12, 12, 8,  4, H2)}  {r(20, 12, 8, 4, H)}
      {/* ── face (rounder / softer) ── */}
      {r(12, 12, 24, 24, SK)}
      {r(8,  16, 4,  8,  SK2)} {r(36, 16, 4, 8, SK2)}
      {/* eyebrows — gentle arched */}
      {r(13, 14, 8, 2, H2)} {r(27, 14, 8, 2, H2)}
      {/* eyes — large and friendly */}
      {r(12, 17, 12, 10, DK)}
      {r(13, 18,  6,  6, WH)} {r(16, 20, 4,  4, H2)}
      {r(17, 21,  2,  2, DK)} {r(13, 18, 2, 2, WH)}
      {r(26, 17, 12, 10, DK)}
      {r(27, 18,  6,  6, WH)} {r(30, 20, 4,  4, H2)}
      {r(31, 21,  2,  2, DK)} {r(27, 18, 2, 2, WH)}
      {/* cute eyelashes */}
      {r(12, 16, 4, 2, DK)} {r(18, 15, 4, 2, DK)} {r(22, 15, 2, 2, DK)}
      {r(26, 15, 2, 2, DK)} {r(30, 15, 4, 2, DK)} {r(34, 16, 4, 2, DK)}
      {/* blush cheeks */}
      {r(10, 26, 6, 4, '#f9a8d4')} {r(32, 26, 6, 4, '#f9a8d4')}
      {/* nose */}
      {r(22, 26, 4, 3, SK2)}
      {/* big smile */}
      {r(14, 31, 4, 3, DK)} {r(30, 31, 4, 3, DK)}
      {r(18, 33, 12, 3, DK)}
      {r(15, 31, 4, 3, '#c0745a')} {r(29, 31, 4, 3, '#c0745a')}
      {r(19, 33, 10, 2, '#c0745a')}
      {/* ── neck ── */}
      {r(18, 36, 12, 8, SK)}
      {/* ── jacket collar ── */}
      {r(12, 42, 24, 4, B)}
      {r(12, 42, 8, 12, B2)}  {/* left lapel */}
      {r(28, 42, 8, 12, B2)}  {/* right lapel */}
      {/* jacket body */}
      {r(8,  44, 32, 18, B)}
      {/* inner shirt (light) */}
      {r(20, 42, 8,  18, AC)}
      {/* name badge */}
      {r(12, 50, 8,  6, BG)} {r(13, 51, 6, 2, '#fff')} {r(13, 54, 6, 1, '#fff')}
      {/* arms */}
      {r(0,  44, 8, 16, B)} {r(40, 44, 8, 16, B)}
      {r(0,  56, 8,  8, SK)} {r(40, 56, 8,  8, SK)}
      {/* ── pants ── */}
      {r(10, 62, 12, 14, PT)} {r(26, 62, 12, 14, PT)}
      {/* ── shoes (green accent) ── */}
      {r(8,  72, 16, 4, H)} {r(24, 72, 16, 4, H)}
      {r(6,  76, 18, 4, SH)} {r(24, 76, 18, 4, SH)}
    </svg>
  )
}

// ── Map agent ID → sprite component ──────────────────────────────────────────
const SPRITE_MAP = {
  xaugod:           XAUGODSprite,
  ut_signal:        UTSignalSprite,
  claude_architect: ClaudeArchSprite,
  risk_guard:       RiskGuardSprite,
  affiliate_bot:    AffiliateBotSprite,
  janie:            JanieSprite,
}

export default function AgentSprite({ agentId, scale = 1 }) {
  const Sprite = SPRITE_MAP[agentId]
  if (!Sprite) return null
  return <Sprite scale={scale} />
}
