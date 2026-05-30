import clsx from 'clsx'

export default function PixelCard({ children, className, glow }) {
  return (
    <div
      className={clsx(
        'bg-px-card border border-px-border rounded-lg p-4 relative overflow-hidden',
        glow === 'green'  && 'shadow-px-glow-green border-px-green/20',
        glow === 'cyan'   && 'shadow-px-glow-cyan border-px-cyan/20',
        glow === 'yellow' && 'shadow-px-glow-yellow border-px-yellow/20',
        className
      )}
    >
      {children}
    </div>
  )
}
