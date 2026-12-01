import { useState } from 'react'
import { useGuideScreen } from '../../../simulator/guide'
import { ACCOUNTS } from '../data/seed'
import { useT } from '../i18n'
import { useNav } from '../nav'
import { ME, useStore } from '../store'
import type { Post } from '../types'
import { Close, Multi, Reels, Search as SearchIcon } from '../components/icons'
import { Empty, Picture, UserRow } from '../components/ui'

export function PostGrid({ posts, title }: { posts: Post[]; title: 'posts' | 'explore' | 'savedList' | 'liked' }) {
  const { push } = useNav()
  return (
    <div className="grid">
      {posts.map((p) => (
        <button key={p.id} onClick={() => push({ name: 'posts', title, ids: posts.map((x) => x.id), start: p.id })}>
          <Picture photo={p.photos[0]} />
          {p.kind === 'reel' ? (
            <span>
              <Reels size={18} />
            </span>
          ) : (
            p.photos.length > 1 && (
              <span>
                <Multi size={18} />
              </span>
            )
          )}
        </button>
      ))}
    </div>
  )
}

export function Search() {
  const { data, update, posts } = useStore()
  const nav = useNav()
  const t = useT()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(false)
  useGuideScreen(active ? 'search.typing' : 'search')

  const q = query.trim().toLowerCase().replace(/^@/, '')
  const matches = ACCOUNTS.filter((a) => !data.blocked.includes(a.id) && (a.username.includes(q) || nav.tr(a.name).toLowerCase().includes(q)))
  const list = q ? matches : ACCOUNTS.filter((a) => data.recent.includes(a.id)).sort((a, b) => data.recent.indexOf(a.id) - data.recent.indexOf(b.id))

  const open = (id: string) => {
    update((d) => void (d.recent = [id, ...d.recent.filter((x) => x !== id)].slice(0, 6)))
    nav.openProfile(id)
  }

  return (
    <div className="screen">
      <div className="search-bar">
        <label className="search-field" data-guide="searchField">
          <SearchIcon size={18} />
          <input value={query} placeholder={t('search')} onFocus={() => setActive(true)} onChange={(e) => setQuery(e.target.value)} />
        </label>
        {active && (
          <button
            className="link-btn plain"
            onClick={() => {
              setActive(false)
              setQuery('')
            }}
          >
            {t('cancel')}
          </button>
        )}
      </div>
      <div className="scroll">
        {active ? (
          <div data-guide="results">
            {!q && list.length > 0 && (
              <div className="section-head">
                <strong>{t('recent')}</strong>
                <button className="link-btn" onClick={() => update((d) => void (d.recent = []))}>
                  {t('clearAll')}
                </button>
              </div>
            )}
            {list.map((a) => (
              <UserRow
                key={a.id}
                userId={a.id}
                onClick={() => open(a.id)}
                right={
                  !q && (
                    <button className="icon-btn muted" aria-label="✕" onClick={() => update((d) => void (d.recent = d.recent.filter((x) => x !== a.id)))}>
                      <Close size={16} />
                    </button>
                  )
                }
              />
            ))}
            {q && !list.length && <Empty icon={<SearchIcon size={48} />} title={t('noResults')} />}
          </div>
        ) : (
          <div data-guide="exploreGrid">
            <PostGrid title="explore" posts={posts.filter((p) => p.authorId !== ME).sort((a, b) => b.likes - a.likes)} />
          </div>
        )}
      </div>
    </div>
  )
}
