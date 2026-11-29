import type { CSSProperties } from 'react'

export default function Asterisk({
  className,
  style,
}: {
  className?: string
  style?: CSSProperties
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} style={style}>
      <path
        d="M12 2.5v19M3.57 7.25l16.86 9.5M20.43 7.25l-16.86 9.5"
        stroke="currentColor"
        strokeWidth="2.4"
      />
    </svg>
  )
}
