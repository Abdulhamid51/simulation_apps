import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { useSettings } from '../../simulator/settings'
import type { Text } from '../../simulator/i18n'
import { ME } from './store'

export type Tab = 'home' | 'reels' | 'messages' | 'search' | 'profile'

export type Route =
  | { name: 'profile'; userId: string }
  | { name: 'posts'; title: 'posts' | 'explore' | 'savedList' | 'liked'; ids: string[]; start: string }
  | { name: 'grid'; list: 'saved' | 'liked' }
  | { name: 'follows'; userId: string; tab: 'followers' | 'following' }
  | { name: 'chat'; userId: string }
  | { name: 'stories'; userId: string }
  | { name: 'create' }
  | { name: 'editProfile' }
  | { name: 'settings' }
  | { name: 'blocked' }
  | { name: 'notifications' }

interface Nav {
  tab: Tab
  stack: { key: number; route: Route }[]
  go: (tab: Tab) => void
  push: (route: Route) => void
  back: () => void
  openProfile: (userId: string) => void
  tr: (text: Text) => string
}

const Ctx = createContext<Nav | null>(null)
export const useNav = () => useContext(Ctx)!

let routeKey = 0

export function NavProvider({ children }: { children: ReactNode }) {
  const { tr } = useSettings()
  const [state, setState] = useState<{ tab: Tab; stack: Nav['stack'] }>({ tab: 'home', stack: [] })

  const actions = useMemo(() => {
    const go = (tab: Tab) => setState({ tab, stack: [] })
    const push = (route: Route) => {
      const key = ++routeKey
      setState((s) => ({ ...s, stack: [...s.stack, { key, route }] }))
    }
    return {
      go,
      push,
      back: () => setState((s) => ({ ...s, stack: s.stack.slice(0, -1) })),
      openProfile: (userId: string) => (userId === ME ? go('profile') : push({ name: 'profile', userId })),
    }
  }, [])

  return <Ctx.Provider value={{ ...state, ...actions, tr }}>{children}</Ctx.Provider>
}
