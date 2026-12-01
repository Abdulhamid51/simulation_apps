import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useGuideScreen } from '../../../simulator/guide'
import { useT } from '../i18n'
import { useNav, type Route } from '../nav'
import { useStore } from '../store'
import { Bookmark, Clock, Heart, Lock, Logout, Right, UserX } from '../components/icons'
import { PostCard } from '../components/PostCard'
import { Dialog, Empty, FollowButton, Row, TopBar, UserRow } from '../components/ui'
import { PostGrid } from './Search'

export function Settings() {
  useGuideScreen('settings')
  const { data, update } = useStore()
  const nav = useNav()
  const t = useT()
  const [confirm, setConfirm] = useState(false)
  const isPrivate = data.me!.isPrivate
  const open = (route: Route, icon: ReactNode, label: string, extra?: number, guide?: string) => (
    <Row icon={icon} label={label} guide={guide} onClick={() => nav.push(route)} extra={<em>{extra} <Right size={16} /></em>} />
  )

  return (
    <div className="screen">
      <TopBar title={t('settings')} />
      <div className="scroll menu">
        <h3>{t('yourActivity')}</h3>
        {open({ name: 'grid', list: 'saved' }, <Bookmark />, t('savedList'), data.posts.filter((p) => p.saved).length, 'savedRow')}
        {open({ name: 'grid', list: 'liked' }, <Heart />, t('liked'), data.posts.filter((p) => p.liked).length)}
        {open({ name: 'notifications' }, <Clock />, t('notifications'))}
        <h3>{t('privacy')}</h3>
        <label className="row" data-guide="private">
          <Lock />
          <span>
            {t('privateAccount')}
            <small>{t('privateHint')}</small>
          </span>
          <input type="checkbox" className="switch" checked={isPrivate} onChange={(e) => update((d) => void (d.me!.isPrivate = e.target.checked))} />
        </label>
        {open({ name: 'blocked' }, <UserX />, t('blockedList'), data.blocked.length, 'blockedRow')}
        <hr />
        <Row icon={<Logout />} label={t('logout')} danger guide="logout" onClick={() => setConfirm(true)} />
      </div>
      {confirm && (
        <Dialog
          title={t('logoutQ')}
          action={t('logout')}
          onClose={() => setConfirm(false)}
          onAction={() => {
            nav.go('home')
            update((d) => void (d.loggedIn = false))
          }}
        />
      )}
    </div>
  )
}

export function Blocked() {
  useGuideScreen('blocked')
  const { data } = useStore()
  const t = useT()
  return (
    <div className="screen">
      <TopBar title={t('blockedList')} />
      <div className="scroll">
        {data.blocked.map((id) => (
          <UserRow key={id} userId={id} right={<FollowButton userId={id} small />} />
        ))}
        {!data.blocked.length && <Empty icon={<UserX size={48} />} title={t('empty')} />}
      </div>
    </div>
  )
}

export function CollectionGrid({ list }: { list: 'saved' | 'liked' }) {
  useGuideScreen(list)
  const { posts } = useStore()
  const t = useT()
  const title = list === 'saved' ? 'savedList' : 'liked'
  const items = posts.filter((p) => p[list])
  return (
    <div className="screen">
      <TopBar title={t(title)} />
      <div className="scroll">
        {items.length ? <PostGrid title={title} posts={items} /> : <Empty icon={list === 'saved' ? <Bookmark size={48} /> : <Heart size={48} />} title={t('empty')} />}
      </div>
    </div>
  )
}

export function PostList({ title, ids, start }: Extract<Route, { name: 'posts' }>) {
  useGuideScreen('post')
  const { posts } = useStore()
  const t = useT()
  const first = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = first.current
    // faqat ro'yxatni suramiz, sahifani emas
    if (el?.parentElement) el.parentElement.scrollTop = el.offsetTop
  }, [])
  const items = ids.map((id) => posts.find((p) => p.id === id)).filter((p) => p !== undefined)
  return (
    <div className="screen">
      <TopBar title={t(title)} />
      <div className="scroll">
        {items.map((p) => (
          <div key={p.id} ref={p.id === start ? first : undefined}>
            <PostCard post={p} />
          </div>
        ))}
        {!items.length && <Empty icon="🗑️" title={t('deleted')} />}
      </div>
    </div>
  )
}
