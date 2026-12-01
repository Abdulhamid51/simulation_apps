import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { LANGS, tx, type Lang, type Text } from './i18n'

export type Theme = 'light' | 'dark'
interface Settings {
  lang: Lang
  theme: Theme
  guide: boolean
}

interface SettingsApi extends Settings {
  set: (patch: Partial<Settings>) => void
  tr: (text: Text) => string
}

const KEY = 'sim:settings'
const Ctx = createContext<SettingsApi | null>(null)

function initial(): Settings {
  const browser = navigator.language.slice(0, 2) as Lang
  const defaults: Settings = {
    lang: LANGS.includes(browser) ? browser : 'uz',
    theme: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
    guide: true,
  }
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
  } catch {
    return defaults
  }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(initial)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* private rejim */
    }
    document.documentElement.dataset.theme = state.theme
    document.documentElement.lang = state.lang
  }, [state])

  const api = useMemo<SettingsApi>(
    () => ({
      ...state,
      set: (patch) => setState((s) => ({ ...s, ...patch })),
      tr: (text) => tx(text, state.lang),
    }),
    [state],
  )

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export function useSettings() {
  const v = useContext(Ctx)
  if (!v) throw new Error('SettingsProvider missing')
  return v
}
