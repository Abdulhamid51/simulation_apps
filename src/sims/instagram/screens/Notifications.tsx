import { useEffect, useState } from 'react'
import { useGuideScreen } from '../../../simulator/guide'
import { useAgo, useT, type Key } from '../i18n'
import { useNav } from '../nav'
import { useStore } from '../store'
import type { Notice } from '../types'
import { Heart } from '../components/icons'
import { Avatar, Empty, FollowButton, Picture, TopBar } from '../components/ui'

const TEXT: Record<Notice['kind'], Key> = { follow: 'nFollow', like: 'nLike', comment: 'nComment', welcome: 'nWelcome' }

export function Notifications() {
  useGuideScreen('notifications')
  const { data, update, user } = useStore()
  const nav = useNav()
  const t = useT()
  const ago = useAgo()
  const [fresh, setFresh] = useState<string[]>([])
  const unread = data.notices.filter((n) => !n.read).map((n) => n.id).join()

  useEffect(() => {
    if (!unread) return
    setFresh((f) => [...f, ...unread.split(',')])
    update((d) => d.notices.forEach((n) => (n.read = true)))
  }, [unread, update])

  const visible = data.notices.filter((n) => !data.blocked.includes(n.userId))
  const sections = [
    { title: 'newSection' as const, items: visible.filter((n) => fresh.includes(n.id)) },
    { title: 'earlier' as const, items: visible.filter((n) => !fresh.includes(n.id)) },
  ]

  return (
    <div className="screen">
      <TopBar title={t('notifications')} />
      <div className="scroll" data-guide="noticeList">
        {!visible.length && <Empty icon={<Heart size={48} />} title={t('empty')} />}
        {sections.map(
          (s) =>
            s.items.length > 0 && (
              <section key={s.title}>
                <div className="section-head">
                  <strong>{t(s.title)}</strong>
                </div>
                {s.items.map((n) => {
                  const u = user(n.userId)
                  const post = data.posts.find((p) => p.id === n.postId)
                  return (
                    <div className="notice" key={n.id}>
                      <button onClick={() => nav.openProfile(u.id)}>
                        <Avatar src={u.avatar} size={46} />
                      </button>
                      <p>
                        {n.kind !== 'welcome' && <strong>{u.username} </strong>}
                        {t(TEXT[n.kind])} {n.text && nav.tr(n.text)} <small>{ago(n.at)}</small>
                      </p>
                      {n.kind === 'follow' && <FollowButton userId={u.id} small />}
                      {post && (
                        <button onClick={() => nav.push({ name: 'posts', title: 'posts', ids: [post.id], start: post.id })}>
                          <Picture photo={post.photos[0]} className="notice-thumb" />
                        </button>
                      )}
                    </div>
                  )
                })}
              </section>
            ),
        )}
      </div>
    </div>
  )
}
