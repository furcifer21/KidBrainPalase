import type { ReactElement } from 'react'
import type { RoomId } from '../data/rooms'

type IconProps = {
  className?: string
}

function GeographyIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden>
      <circle cx="24" cy="24" r="18" fill="currentColor" opacity="0.18" />
      <circle cx="24" cy="24" r="14" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M10 24h28M24 10c-4 4-6 9-6 14s2 10 6 14c4-4 6-9 6-14s-2-10-6-14Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <path
        d="M14 17c3 1 6 1 9-1 3 3 7 4 11 2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function DrawingIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden>
      <rect x="10" y="12" width="28" height="24" rx="4" fill="currentColor" opacity="0.18" />
      <path
        d="M16 30l6-10 5 7 3-4 4 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="19" cy="18" r="2.5" fill="currentColor" />
      <path
        d="M32 34l6-10 2 3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

function LanguagesIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden>
      <rect x="8" y="14" width="18" height="14" rx="4" fill="currentColor" opacity="0.18" />
      <rect x="22" y="22" width="18" height="14" rx="4" fill="currentColor" opacity="0.28" />
      <path
        d="M12 21h10M14 25h6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M26 29h10M28 33h6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

const icons: Record<RoomId, (props: IconProps) => ReactElement> = {
  geography: GeographyIcon,
  drawing: DrawingIcon,
  languages: LanguagesIcon,
}

export function RoomIcon({ id, className }: { id: RoomId; className?: string }) {
  const Icon = icons[id]
  return <Icon className={className} />
}
