import { useEffect, useRef, useState, type ComponentType } from 'react'
import { LANGS, l, type L, type Lang } from './i18n'
import { GuideCard, GuideProvider, GuideSpotlight, type GuideBook } from './guide'
import { SettingsProvider, useSettings } from './settings'
import { BulbIcon, GearIcon, MoonIcon, SunIcon } from './icons'

/** Har bir yangi simulyatsiya (ilova, sayt, web app) shu ko'rinishda ulanadi. */
export interface Simulation {
  id: string
  title: L
  App: ComponentType
  guide: GuideBook
  reset: () => Promise<unknown>
}

const ui = {
  sim: l('Simulyatsiya', 'Симуляция', 'Simulation'),
  settings: l('Simulyatsiya sozlamalari', 'Настройки симуляции', 'Simulation settings'),
  language: l('Til', 'Язык', 'Language'),
  theme: l('Mavzu', 'Тема', 'Theme'),
  light: l("Yorug'", 'Светлая', 'Light'),
  dark: l("Qorong'i", 'Тёмная', 'Dark'),
  guide: l("O'rganish rejimi", 'Режим обучения', 'Learning mode'),
  data: l("Ma'lumotlar", 'Данные', 'Data'),
  dataHint: l(
    "Hamma narsa faqat shu qurilmada saqlanadi va internetga yuborilmaydi.",
    'Всё хранится только на этом устройстве и никуда не отправляется.',
    'Everything is stored only on this device and is never sent anywhere.',
  ),
  clear: l("Ma'lumotlarni tozalash", 'Очистить данные', 'Clear data'),
  confirm: l(
    "Profil, postlar va xabarlar butunlay o'chadi. Davom etasizmi?",
    'Профиль, публикации и сообщения будут удалены навсегда. Продолжить?',
    'Your profile, posts and messages will be deleted forever. Continue?',
  ),
  yes: l("Ha, o'chirish", 'Да, удалить', 'Yes, delete'),
  cancel: l('Bekor qilish', 'Отмена', 'Cancel'),
  cleared: l("Ma'lumotlar tozalandi", 'Данные очищены', 'Data cleared'),
  close: l('Yopish', 'Закрыть', 'Close'),
}

const LANG_NAMES: Record<Lang, string> = { uz: "O'zbekcha", ru: 'Русский', en: 'English' }

export function SimShell({ sim }: { sim: Simulation }) {
  return (
    <SettingsProvider>
      <GuideProvider book={sim.guide}>
        <Shell sim={sim} />
      </GuideProvider>
    </SettingsProvider>
  )
}

function Shell({ sim }: { sim: Simulation }) {
  const { lang, theme, guide, set, tr } = useSettings()
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [run, setRun] = useState(0)
  const [cardTop, setCardTop] = useState(false)
  const screenRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.title = `${tr(ui.sim)} — ${tr(sim.title)}`
  }, [tr, sim])

  const reset = async () => {
    await sim.reset()
    setRun((r) => r + 1)
    setSettingsOpen(false)
  }

  return (
    <div className="sim">
      <header className="sim-bar">
        <div className="sim-title">
          <span>{tr(ui.sim)}</span>
          <strong>{tr(sim.title)}</strong>
        </div>
        <button className={`sim-tool bulb ${guide ? 'on' : ''}`} onClick={() => set({ guide: !guide })} aria-pressed={guide} title={tr(ui.guide)} aria-label={tr(ui.guide)}>
          <BulbIcon filled={guide} />
        </button>
        <div className="sim-seg" role="group" aria-label={tr(ui.language)}>
          {LANGS.map((code) => (
            <button key={code} className={code === lang ? 'on' : ''} onClick={() => set({ lang: code })}>
              {code.toUpperCase()}
            </button>
          ))}
        </div>
        <button className="sim-tool" onClick={() => set({ theme: theme === 'dark' ? 'light' : 'dark' })} title={tr(ui.theme)} aria-label={tr(ui.theme)}>
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>
        <button className="sim-tool" onClick={() => setSettingsOpen(true)} title={tr(ui.settings)} aria-label={tr(ui.settings)}>
          <GearIcon />
        </button>
      </header>

      <main className="sim-stage">
        <div className="phone">
          <div className="phone-screen" ref={screenRef}>
            <sim.App key={run} />
            <GuideSpotlight screenRef={screenRef} onSide={setCardTop} />
          </div>
        </div>
        <GuideCard placeTop={cardTop} />
      </main>

      {settingsOpen && <SettingsDialog onClose={() => setSettingsOpen(false)} onReset={reset} />}
    </div>
  )
}

function SettingsDialog({ onClose, onReset }: { onClose: () => void; onReset: () => void }) {
  const { lang, theme, guide, set, tr } = useSettings()
  const [confirming, setConfirming] = useState(false)
  return (
    <div className="sim-modal" onClick={onClose}>
      <div className="sim-dialog" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <h2>{tr(ui.settings)}</h2>

        <label>{tr(ui.language)}</label>
        <div className="sim-seg wide">
          {LANGS.map((code) => (
            <button key={code} className={code === lang ? 'on' : ''} onClick={() => set({ lang: code })}>
              {LANG_NAMES[code]}
            </button>
          ))}
        </div>

        <label>{tr(ui.theme)}</label>
        <div className="sim-seg wide">
          {(['light', 'dark'] as const).map((v) => (
            <button key={v} className={v === theme ? 'on' : ''} onClick={() => set({ theme: v })}>
              {tr(ui[v])}
            </button>
          ))}
        </div>

        <label className="sim-row">
          <span>💡 {tr(ui.guide)}</span>
          <input type="checkbox" checked={guide} onChange={(e) => set({ guide: e.target.checked })} />
        </label>

        <label>{tr(ui.data)}</label>
        <p>{tr(ui.dataHint)}</p>
        {confirming ? (
          <div className="sim-confirm">
            <p>{tr(ui.confirm)}</p>
            <button className="sim-btn danger" onClick={onReset}>
              {tr(ui.yes)}
            </button>
            <button className="sim-btn ghost" onClick={() => setConfirming(false)}>
              {tr(ui.cancel)}
            </button>
          </div>
        ) : (
          <button className="sim-btn danger" onClick={() => setConfirming(true)}>
            {tr(ui.clear)}
          </button>
        )}
        <button className="sim-btn ghost" onClick={onClose}>
          {tr(ui.close)}
        </button>
      </div>
    </div>
  )
}
