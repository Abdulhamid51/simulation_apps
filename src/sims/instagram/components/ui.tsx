import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { imageUrl, readImage } from '../data/art'
import type { Img, Photo } from '../types'
import { useStore, ME } from '../store'
import { useT } from '../i18n'
import { useNav } from '../nav'
import { Back } from './icons'

/* ---------- Oyna va bildirishlar uchun ildiz ---------- */
interface Overlay {
  root: HTMLElement | null
  toast: (text: string) => void
}
const OverlayCtx = createContext<Overlay>({ root: null, toast: () => {} })
export const useToast = () => useContext(OverlayCtx).toast

export function OverlayProvider({ children }: { children: ReactNode }) {
  const [root, setRoot] = useState<HTMLElement | null>(null)
  const [message, setMessage] = useState<{ text: string; id: number } | null>(null)
  const toast = useCallback((text: string) => setMessage((m) => ({ text, id: (m?.id ?? 0) + 1 })), [])

  useEffect(() => {
    if (!message) return
    const id = setTimeout(() => setMessage(null), 2200)
    return () => clearTimeout(id)
  }, [message])

  return (
    <OverlayCtx.Provider value={{ root, toast }}>
      <div className="ig" ref={setRoot}>
        {children}
        {message && (
          <div className="toast" role="status" key={message.id}>
            {message.text}
          </div>
        )}
      </div>
    </OverlayCtx.Provider>
  )
}

function Portal({ children }: { children: ReactNode }) {
  const { root } = useContext(OverlayCtx)
  return root ? createPortal(children, root) : null
}

/** Pastdan chiqadigan oyna */
export function Sheet({ title, onClose, children, tall }: { title?: string; onClose: () => void; children: ReactNode; tall?: boolean }) {
  const t = useT()
  return (
    <Portal>
      <div className="scrim" onClick={onClose}>
        <div className={`sheet ${tall ? 'tall' : ''}`} role="dialog" aria-label={title} onClick={(e) => e.stopPropagation()}>
          <button className="grabber" onClick={onClose} aria-label={t('cancel')} />
          {title && <h2>{title}</h2>}
          {children}
        </div>
      </div>
    </Portal>
  )
}

export function Dialog({ title, text, action, onAction, onClose }: { title: string; text?: string; action: string; onAction: () => void; onClose: () => void }) {
  const t = useT()
  return (
    <Portal>
      <div className="scrim center" onClick={onClose}>
        <div className="dialog" role="alertdialog" onClick={(e) => e.stopPropagation()}>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
          <button className="danger" onClick={onAction}>
            {action}
          </button>
          <button onClick={onClose}>{t('cancel')}</button>
        </div>
      </div>
    </Portal>
  )
}

export function Row({ icon, label, onClick, danger, extra, guide }: { icon?: ReactNode; label: string; onClick: () => void; danger?: boolean; extra?: ReactNode; guide?: string }) {
  return (
    <button className={`row ${danger ? 'danger' : ''}`} onClick={onClick} data-guide={guide}>
      {icon}
      <span>{label}</span>
      {extra}
    </button>
  )
}

/* ---------- Ekran qismlari ---------- */
export function TopBar({ title, right, onBack }: { title: ReactNode; right?: ReactNode; onBack?: () => void }) {
  const nav = useNav()
  return (
    <header className="topbar">
      <button className="icon-btn" onClick={onBack ?? nav.back} aria-label="←" data-guide="back">
        <Back />
      </button>
      <h1>{title}</h1>
      <div className="topbar-right">{right}</div>
    </header>
  )
}

export function Avatar({ src, size = 32, ring }: { src: Img; size?: number; ring?: 'new' | 'seen' }) {
  return (
    <span className={`avatar ${ring ?? ''}`} style={{ width: size, height: size }}>
      {src ? (
        <img src={imageUrl(src)} alt="" />
      ) : (
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <rect width="40" height="40" fill="var(--ig-field)" />
          <circle cx="20" cy="16" r="8" fill="var(--ig-muted)" />
          <path d="M5 40c2-18 28-18 30 0Z" fill="var(--ig-muted)" />
        </svg>
      )}
    </span>
  )
}

export function Picture({ photo, className }: { photo: Photo; className?: string }) {
  return <img className={className} src={imageUrl(photo.src)} style={{ filter: photo.filter }} alt="" draggable={false} />
}

export function FollowButton({ userId, small }: { userId: string; small?: boolean }) {
  const { data, toggleFollow, toggleBlock } = useStore()
  const t = useT()
  if (userId === ME) return null
  const blocked = data.blocked.includes(userId)
  const on = data.following.includes(userId)
  const label = blocked ? 'unblock' : on ? 'following' : data.followers.includes(userId) ? 'followBack' : 'follow'
  return (
    <button
      className={`btn ${on || blocked ? '' : 'primary'} ${small ? 'small' : ''}`}
      data-guide="follow"
      onClick={(e) => {
        e.stopPropagation()
        if (blocked) toggleBlock(userId)
        else toggleFollow(userId)
      }}
    >
      {t(label)}
    </button>
  )
}

export function UserRow({ userId, sub, right, onClick }: { userId: string; sub?: ReactNode; right?: ReactNode; onClick?: () => void }) {
  const { user } = useStore()
  const nav = useNav()
  const { tr } = nav
  const u = user(userId)
  return (
    <div className="user-row">
      <button onClick={onClick ?? (() => nav.openProfile(userId))}>
        <Avatar src={u.avatar} size={50} />
        <span>
          <strong>{u.username}</strong>
          <small>{sub ?? tr(u.name)}</small>
        </span>
      </button>
      {right}
    </div>
  )
}

export function Empty({ icon, title, text, children }: { icon: ReactNode; title: string; text?: string; children?: ReactNode }) {
  return (
    <div className="empty">
      <span>{icon}</span>
      <strong>{title}</strong>
      {text && <p>{text}</p>}
      {children}
    </div>
  )
}

/** Qurilmadan rasm tanlash */
export function FileButton({ onImage, children, className, max, guide }: { onImage: (src: string) => void; children: ReactNode; className?: string; max?: number; guide?: string }) {
  const input = useRef<HTMLInputElement>(null)
  const toast = useToast()
  const t = useT()
  return (
    <>
      <button className={className} onClick={() => input.current?.click()} data-guide={guide}>
        {children}
      </button>
      <input
        ref={input}
        type="file"
        accept="image/*"
        hidden
        onClick={(e) => e.stopPropagation()}
        onChange={async (e) => {
          const file = e.target.files?.[0]
          e.target.value = ''
          if (!file) return
          try {
            onImage(await readImage(file, max))
          } catch {
            toast(t('badImage'))
          }
        }}
      />
    </>
  )
}
