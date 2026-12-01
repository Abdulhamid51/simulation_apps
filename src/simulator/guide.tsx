// O'rganish rejimi (lampochka): ekran bo'yicha qadamlar, yoritib ko'rsatish va topshiriqlar.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import type { L } from './i18n'
import { l } from './i18n'
import { useSettings } from './settings'
import { BulbIcon, CheckIcon, ChevronIcon } from './icons'

export interface GuideStep {
  /** Ilovadagi data-guide="..." qiymati */
  target?: string
  title: L
  text: L
}
export type GuideBook = Record<string, GuideStep[]>
export interface Mission {
  id: string
  title: L
  done: boolean
}

interface Register {
  push: (screen: string) => () => void
  setMissions: (m: Mission[]) => void
}
interface State {
  steps: GuideStep[]
  index: number
  setIndex: (i: number) => void
  missions: Mission[]
}

const RegisterCtx = createContext<Register | null>(null)
const StateCtx = createContext<State | null>(null)

export function GuideProvider({ book, children }: { book: GuideBook; children: ReactNode }) {
  const [stack, setStack] = useState<{ key: number; screen: string }[]>([])
  const [missions, setMissions] = useState<Mission[]>([])
  const [position, setPosition] = useState({ screen: '', index: 0 })
  const counter = useRef(0)

  const push = useCallback((screen: string) => {
    const key = ++counter.current
    setStack((s) => [...s, { key, screen }])
    return () => setStack((s) => s.filter((e) => e.key !== key))
  }, [])

  const register = useMemo(() => ({ push, setMissions }), [push])

  const screen = stack.at(-1)?.screen ?? ''
  const steps = book[screen] ?? []
  const index = position.screen === screen ? Math.min(position.index, Math.max(steps.length - 1, 0)) : 0

  return (
    <RegisterCtx.Provider value={register}>
      <StateCtx.Provider value={{ steps, index, missions, setIndex: (i) => setPosition({ screen, index: i }) }}>
        {children}
      </StateCtx.Provider>
    </RegisterCtx.Provider>
  )
}

/** Ekran/oyna ochilganda chaqiriladi — yo'riqnoma shunga mos matn ko'rsatadi. */
export function useGuideScreen(screen: string) {
  const register = useContext(RegisterCtx)!
  useEffect(() => register.push(screen), [register, screen])
}

export function useReportMissions(missions: Mission[]) {
  const register = useContext(RegisterCtx)!
  const signature = missions.map((m) => `${m.id}:${m.done}`).join('|')
  const latest = useRef(missions)
  latest.current = missions
  useEffect(() => register.setMissions(latest.current), [register, signature])
}

interface Rect {
  top: number
  left: number
  width: number
  height: number
}

function findVisible(root: HTMLElement, target: string) {
  const all = root.querySelectorAll<HTMLElement>(`[data-guide="${target}"]`)
  for (let i = all.length - 1; i >= 0; i--) {
    const r = all[i].getBoundingClientRect()
    if (!r.width || !r.height) continue
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)
    if (hit && (all[i].contains(hit) || hit.closest('.guide-card'))) return all[i]
  }
  return null
}

/** Telefon ekrani ustidagi miltillovchi halqa. Bosishlarga xalaqit bermaydi. */
export function GuideSpotlight({ screenRef, onSide }: { screenRef: RefObject<HTMLDivElement | null>; onSide: (low: boolean) => void }) {
  const { guide } = useSettings()
  const { steps, index } = useContext(StateCtx)!
  const target = steps[index]?.target
  const [rect, setRect] = useState<Rect | null>(null)
  const sideRef = useRef(onSide)
  sideRef.current = onSide

  useEffect(() => {
    setRect(null)
    if (!guide || !target) {
      sideRef.current(false)
      return
    }
    let frame = 0
    let scrolled = false
    let last = ''
    const tick = () => {
      const root = screenRef.current
      if (root) {
        if (!scrolled) {
          const all = root.querySelectorAll<HTMLElement>(`[data-guide="${target}"]`)
          if (all.length) {
            all[all.length - 1].scrollIntoView({ block: 'nearest', inline: 'nearest' })
            scrolled = true
          }
        }
        const el = findVisible(root, target)
        let next: Rect | null = null
        if (el) {
          const a = el.getBoundingClientRect()
          const b = root.getBoundingClientRect()
          next = { top: a.top - b.top, left: a.left - b.left, width: a.width, height: a.height }
          sideRef.current(a.top + a.height / 2 > b.top + b.height * 0.55)
        }
        const sig = JSON.stringify(next)
        if (sig !== last) {
          last = sig
          setRect(next)
        }
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [guide, target, screenRef])

  if (!guide || !rect) return null
  const pad = 4
  return (
    <div
      className="guide-ring"
      style={{ top: rect.top - pad, left: rect.left - pad, width: rect.width + pad * 2, height: rect.height + pad * 2 }}
    />
  )
}

const ui = {
  title: l("O'rganish rejimi", 'Режим обучения', 'Learning mode'),
  back: l('Orqaga', 'Назад', 'Back'),
  next: l('Keyingi', 'Дальше', 'Next'),
  restart: l('Boshidan', 'Сначала', 'Restart'),
  missions: l('Topshiriqlar', 'Задания', 'Missions'),
  allDone: l('Barakalla! Hamma topshiriq bajarildi 🎉', 'Молодец! Все задания выполнены 🎉', 'Great job! All missions completed 🎉'),
  nextMission: l('Navbatdagi topshiriq', 'Следующее задание', 'Next mission'),
  hide: l('Kichraytirish', 'Свернуть', 'Minimize'),
  empty: l("Ilovani bosib ko'ring!", 'Попробуй понажимать в приложении!', 'Try tapping around the app!'),
}

export function GuideCard({ placeTop }: { placeTop: boolean }) {
  const { guide, tr, set } = useSettings()
  const { steps, index, setIndex, missions } = useContext(StateCtx)!
  const [open, setOpen] = useState(false)
  const [mini, setMini] = useState(false)
  if (!guide) return null

  const step = steps[index]
  const done = missions.filter((m) => m.done).length
  const current = missions.find((m) => !m.done)

  if (mini) {
    return (
      <button className={`guide-card guide-mini ${placeTop ? 'at-top' : ''}`} onClick={() => setMini(false)}>
        <BulbIcon filled /> {steps.length > 0 && `${index + 1}/${steps.length}`}
      </button>
    )
  }

  return (
    <aside className={`guide-card ${placeTop ? 'at-top' : ''}`} aria-live="polite">
      <header>
        <span className="guide-badge">
          <BulbIcon filled /> {tr(ui.title)}
        </span>
        <button className="guide-icon-btn guide-minimize" onClick={() => setMini(true)} aria-label={tr(ui.hide)}>
          <ChevronIcon />
        </button>
        <button className="guide-icon-btn" onClick={() => set({ guide: false })} aria-label="✕">
          ✕
        </button>
      </header>

      {step ? (
        <>
          <h3>{tr(step.title)}</h3>
          <p>{tr(step.text)}</p>
          <div className="guide-nav">
            <button className="sim-btn ghost" disabled={index === 0} onClick={() => setIndex(index - 1)}>
              {tr(ui.back)}
            </button>
            <span>
              {index + 1} / {steps.length}
            </span>
            <button className="sim-btn" disabled={steps.length < 2} onClick={() => setIndex((index + 1) % steps.length)}>
              {tr(index === steps.length - 1 && steps.length > 1 ? ui.restart : ui.next)}
            </button>
          </div>
        </>
      ) : (
        <p>{tr(ui.empty)}</p>
      )}

      {missions.length > 0 && (
        <div className="missions">
          <button className="missions-head" onClick={() => setOpen(!open)} aria-expanded={open}>
            <strong>
              {tr(ui.missions)} {done}/{missions.length}
            </strong>
            <span className="progress">
              <i style={{ width: `${(done / missions.length) * 100}%` }} />
            </span>
            <ChevronIcon up={!open} />
          </button>
          {open ? (
            <ul>
              {missions.map((m) => (
                <li key={m.id} className={m.done ? 'done' : ''}>
                  <span className="check">{m.done && <CheckIcon />}</span>
                  {tr(m.title)}
                </li>
              ))}
            </ul>
          ) : (
            <div className="next-mission">
              {current ? (
                <>
                  <small>{tr(ui.nextMission)}:</small> {tr(current.title)}
                </>
              ) : (
                tr(ui.allDone)
              )}
            </div>
          )}
        </div>
      )}
    </aside>
  )
}
