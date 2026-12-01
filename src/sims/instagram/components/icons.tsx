import type { ReactNode } from 'react'

interface P {
  size?: number
  fill?: boolean
}
const make = (draw: (fill: boolean) => ReactNode) =>
  function Icon({ size = 26, fill = false }: P) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {draw(fill)}
      </svg>
    )
  }
const solid = (f: boolean) => (f ? 'currentColor' : 'none')

export const Home = make((f) => (
  <path d="M3 10.2a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6a2 2 0 0 1 .7 1.5V19a2 2 0 0 1-2 2h-3.5a1 1 0 0 1-1-1v-4a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1v4a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2Z" fill={solid(f)} />
))
export const Search = make((f) => (
  <>
    <circle cx="10.5" cy="10.5" r="7.5" strokeWidth={f ? 3 : 1.9} />
    <path d="m16 16 5 5" strokeWidth={f ? 3 : 1.9} />
  </>
))
export const Reels = make((f) => (
  <>
    <rect x="3" y="3" width="18" height="18" rx="5" fill={solid(f)} />
    <g stroke={f ? 'var(--ig-bg)' : 'currentColor'}>
      <path d="M3.5 8.5h17M8.5 3.5 11.5 8.5M14.5 3.5l3 5" />
      <path d="m10 11.8 5 2.9-5 2.9Z" fill={f ? 'var(--ig-bg)' : 'none'} />
    </g>
  </>
))
export const Plane = make((f) => (
  <>
    <path d="M21.5 3 2.5 9.8l7.7 3.7 3.8 7.7Z" fill={solid(f)} />
    <path d="M21.5 3 10.2 13.5" stroke={f ? 'var(--ig-bg)' : 'currentColor'} />
  </>
))
export const Heart = make((f) => (
  <path d="M12 20.5S3 15.3 3 8.9A4.9 4.9 0 0 1 12 6.2a4.9 4.9 0 0 1 9 2.7c0 6.4-9 11.6-9 11.6Z" fill={solid(f)} />
))
export const CommentIcon = make(() => <path d="M20.7 17A9.5 9.5 0 1 0 17 20.7L21.5 22Z" />)
export const Repost = make(() => <path d="m17 2 3.5 3.5L17 9M3.5 11v-1.5a4 4 0 0 1 4-4h13M7 22l-3.5-3.5L7 15M20.5 13v1.5a4 4 0 0 1-4 4h-13" />)
export const Bookmark = make((f) => <path d="M19 21l-7-6-7 6V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1Z" fill={solid(f)} />)
export const Plus = make(() => <path d="M12 4v16M4 12h16" />)
export const PlusBox = make(() => (
  <>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <path d="M12 8v8M8 12h8" />
  </>
))
export const Menu = make(() => <path d="M3 6h18M3 12h18M3 18h18" />)
export const Back = make(() => <path d="m15 4-8 8 8 8" />)
export const Right = make(() => <path d="m9 5 7 7-7 7" />)
export const Down = make(() => <path d="m6 9 6 6 6-6" />)
export const Close = make(() => <path d="M5 5l14 14M19 5 5 19" />)
export const More = make(() => (
  <g fill="currentColor" stroke="none">
    <circle cx="5" cy="12" r="1.7" />
    <circle cx="12" cy="12" r="1.7" />
    <circle cx="19" cy="12" r="1.7" />
  </g>
))
export const Grid = make(() => <path d="M3.5 3.5h17v17h-17ZM9.2 3.5v17M14.8 3.5v17M3.5 9.2h17M3.5 14.8h17" />)
export const Tagged = make(() => (
  <>
    <path d="M3 5.5a2 2 0 0 1 2-2h4L12 1.5l3 2h4a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    <circle cx="12" cy="10" r="3" />
    <path d="M6.5 21c.8-6 10.2-6 11 0" />
  </>
))
export const Lock = make(() => (
  <>
    <rect x="5" y="10" width="14" height="11" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
  </>
))
export const Camera = make(() => (
  <>
    <path d="M3 8a2 2 0 0 1 2-2h2.5L9 3.5h6L16.5 6H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    <circle cx="12" cy="13" r="3.5" />
  </>
))
export const Pin = make(() => (
  <>
    <path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="2.5" />
  </>
))
export const Music = make(() => (
  <>
    <path d="M9 18V5l11-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="17" cy="16" r="3" />
  </>
))
export const Trash = make(() => <path d="M4 6h16M9 6V3.5h6V6M6 6l1 15h10l1-15M10 10v7M14 10v7" />)
export const LinkIcon = make(() => <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3A4.5 4.5 0 0 0 13 4.6l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3A4.5 4.5 0 0 0 11 19.4l1-1" />)
export const Warning = make(() => <path d="M12 3 2 20.5h20ZM12 10v5M12 17.8v.01" />)
export const UserX = make(() => (
  <>
    <circle cx="9" cy="8" r="4" />
    <path d="M2 21c1-8 13-8 14 0M16.5 8l5 5M21.5 8l-5 5" />
  </>
))
export const Compose = make(() => <path d="M11 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-6M17.5 3.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4Z" />)
export const Multi = make(() => (
  <>
    <rect x="3" y="8" width="13" height="13" rx="2" />
    <path d="M8 4h10a3 3 0 0 1 3 3v10" />
  </>
))
export const Clock = make(() => (
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" />
  </>
))
export const Logout = make(() => <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />)
export const Check = make(() => <path d="m4 12.5 5 5L20 6.5" />)
