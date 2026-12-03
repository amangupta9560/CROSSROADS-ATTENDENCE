/* eslint-disable react-refresh/only-export-components */
import { Compass } from 'lucide-react'

export const EXPO_EASE = [0.22, 1, 0.36, 1]
export const SPRING_TRANSITION = { type: 'spring', stiffness: 360, damping: 32 }

export function BrandEmblem({ size = 'md' }) {
  const dimensions = size === 'lg' ? 'w-12 h-12 rounded-xl' : 'w-10 h-10 rounded-lg'
  const innerRadius = size === 'lg' ? 'rounded-[10px]' : 'rounded-[6px]'
  const diamondSize = size === 'lg' ? 'w-6 h-6' : 'w-5 h-5'
  const textSize = size === 'lg' ? 'text-base' : 'text-sm'

  return (
    <div
      className={`relative shrink-0 ${dimensions} p-[1.5px] bg-gradient-to-br from-[#223668] via-[#2c4688] to-[#c88c32] shadow-md`}
      aria-hidden="true"
    >
      <div
        className={`relative w-full h-full ${innerRadius} bg-[#223668] flex items-center justify-center overflow-hidden`}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 20% 18%, rgba(222, 200, 160, 0.28), transparent 68%)',
          }}
        />
        <div
          className={`absolute ${diamondSize} rotate-45 border border-[#dec8a0]/40 rounded-[2px]`}
        />
        <span
          className={`relative z-10 font-display font-black ${textSize} tracking-tight text-[#dec8a0] select-none`}
        >
          CR
        </span>
      </div>
    </div>
  )
}

export function CornerBrackets({ tone = 'light' }) {
  const innerStroke = tone === 'dark' ? 'rgba(222, 200, 160, 0.35)' : 'rgba(34, 54, 104, 0.4)'
  const innerDot = tone === 'dark' ? '#dec8a0' : '#223668'

  const cornerSvg = (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M3 37V12C3 7.02944 7.02944 3 12 3H37"
        stroke="#c88c32"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect x="1.5" y="1.5" width="5" height="5" rx="1" fill="#c88c32" />
      <path
        d="M9.5 31V14.5C9.5 11.7386 11.7386 9.5 14.5 9.5H31"
        stroke={innerStroke}
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="9.5" cy="9.5" r="1.5" fill={innerDot} opacity="0.6" />
    </svg>
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
      <div className="absolute top-2.5 left-2.5 opacity-80">{cornerSvg}</div>
      <div className="absolute top-2.5 right-2.5 -scale-x-100 opacity-80">{cornerSvg}</div>
      <div className="absolute bottom-2.5 left-2.5 -scale-y-100 opacity-80">{cornerSvg}</div>
      <div className="absolute bottom-2.5 right-2.5 -scale-x-100 -scale-y-100 opacity-80">
        {cornerSvg}
      </div>
    </div>
  )
}

export function OrnamentDivider({ tone = 'light', className = '' }) {
  const tickColor = tone === 'dark' ? '#dec8a0' : '#223668'
  const ruleClass =
    tone === 'dark'
      ? 'from-transparent via-[#c88c32]/55 to-[#dec8a0]/40'
      : 'from-transparent via-[#c88c32]/55 to-[#223668]/45'
  const ruleRightClass =
    tone === 'dark'
      ? 'from-[#dec8a0]/40 via-[#c88c32]/55 to-transparent'
      : 'from-[#223668]/45 via-[#c88c32]/55 to-transparent'

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className={`h-px flex-1 bg-gradient-to-r ${ruleClass}`} />
      <svg width="36" height="20" viewBox="0 0 36 20" fill="none" className="shrink-0">
        <line x1="2" y1="10" x2="10" y2="10" stroke={tickColor} strokeOpacity="0.45" strokeWidth="1" />
        <rect
          x="18"
          y="3.5"
          width="9"
          height="9"
          transform="rotate(45 18 3.5)"
          stroke="#c88c32"
          strokeWidth="1.4"
        />
        <circle cx="18" cy="10" r="2" fill="#c88c32" />
        <line x1="26" y1="10" x2="34" y2="10" stroke={tickColor} strokeOpacity="0.45" strokeWidth="1" />
      </svg>
      <div className={`h-px flex-1 bg-gradient-to-r ${ruleRightClass}`} />
    </div>
  )
}

export function CompassWatermark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      className={`pointer-events-none select-none animate-compass-slow ${className}`}
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
      <circle cx="100" cy="100" r="64" stroke="currentColor" strokeWidth="1" />
      <circle cx="100" cy="100" r="26" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
      <path d="M100 6V42M100 158V194M6 100H42M158 100H194" stroke="currentColor" strokeWidth="1.2" />
      <path d="M100 26L112 88L174 100L112 112L100 174L88 112L26 100L88 88L100 26Z" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

export function DatePill({ variant = 'light' }) {
  if (variant === 'dark') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-500/35">
        <Compass className="w-3.5 h-3.5 text-amber-400" />
        FEB 05–06, 2027
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1.5 bg-[#f5f6fa] border border-[#223668]/15 rounded px-2 py-0.5 font-mono text-[10px] font-bold text-[#223668]">
      <Compass className="w-3 h-3 text-[#c88c32]" />
      FEB 05–06
    </span>
  )
}
