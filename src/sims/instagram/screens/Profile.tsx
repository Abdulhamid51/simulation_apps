import { useState } from 'react'
import { useGuideScreen } from '../../../simulator/guide'
import { STRANGER } from '../data/seed'
import { count, useT } from '../i18n'
import { useNav } from '../nav'
import { ME, useMe, useStore } from '../store'
import type { Me } from '../types'
import { Back, Bookmark, Camera, Down, Grid, LinkIcon, Lock, Menu, More, Plus, Reels, Repost, Tagged, UserX, Warning } from '../components/icons'
import { AvatarSheet } from '../components/sheets'
import { Avatar, Dialog, Empty, FollowButton, Row, Sheet, TopBar, UserRow, useToast } from '../components/ui'
import { useStartCreate } from './Home'
import { PostGrid } from './Search'
import { USERNAME_RE, usernameError } from './Auth'

type ProfileTab = 'grid' | 'reels' | 'reposts' | 'tagged'

export function Profile({ userId, root }: { userId: string; root?: boolean }) {
  const own = userId === ME
  useGuideScreen(own ? 'profile.me' : userId === STRANGER ? 'profile.stranger' : 'profile.other')
  const { data, posts, user, toggleBlock } = useStore()
  const nav = useNav()
  const t = useT()
  const toast = useToast()
  const create = useStartCreate()
  const [tab, setTab] = useState<ProfileTab>('grid')
  const [sheet, setSheet] = useState<'avatar' | 'menu' | 'block' | null>(null)
  const u = user(userId)
  const blocked = data.blocked.includes(userId)
  const theirs = posts.filter((p) => p.authorId === userId)
  const shown =
    tab === 'grid' ? theirs.filter((p) => p.kind === 'post') : tab === 'reels' ? theirs.filter((p) => p.kind === 'reel') : tab === 'reposts' && own ? posts.filter((p) => p.reposted) : []
  const hasStory = !blocked && data.stories.some((s) => s.authorId === userId)
  const unseen = data.stories.some((s) => s.authorId === userId && !s.seen)
  const bio = nav.tr(u.bio)
  const pronouns = own ? data.me!.pronouns : ''

  const share = () => {
    navigator.clipboard?.writeText(`https://example.com/${u.username}`).catch(() => {})
    toast(t('linkCopied'))
  }

  const stats = [
    { label: 'statPosts' as const, value: theirs.length, tab: null },
    { label: 'statFollowers' as const, value: u.followers, tab: 'followers' as const },
    { label: 'statFollowing' as const, value: u.following, tab: 'following' as const },
  ]

  return (
    <div className="screen">
      <header className="topbar spread">
        {!root && (
          <button className="icon-btn" onClick={nav.back} aria-label="←" data-guide="back">
            <Back />
          </button>
        )}
        <h1 className="handle">
          {u.isPrivate && <Lock size={16} />}
          {u.username}
          {own && <Down size={16} />}
        </h1>
        <div className="topbar-right">
          {own ? (
            <>
              <button className="icon-btn" onClick={() => create('post')} aria-label={t('newPost')} data-guide="create">
                <Plus />
              </button>
              <button className="icon-btn" onClick={() => nav.push({ name: 'settings' })} aria-label={t('settings')} data-guide="settings">
                <Menu />
              </button>
            </>
          ) : (
            <button className="icon-btn" onClick={() => setSheet('menu')} aria-label="⋯" data-guide="profileMore">
              <More />
            </button>
          )}
        </div>
      </header>

      <div className="scroll">
        <div className="profile-head">
          <div className="profile-avatar" data-guide="avatar">
            <button onClick={() => (hasStory ? nav.push({ name: 'stories', userId }) : own && setSheet('avatar'))}>
              <Avatar src={u.avatar} size={86} ring={hasStory ? (unseen ? 'new' : 'seen') : undefined} />
            </button>
            {own && (
              <button className="story-add" onClick={() => create('story')} aria-label={t('newStory')}>
                +
              </button>
            )}
          </div>
          <div className="profile-meta">
            <strong>{nav.tr(u.name)}</strong>
            <div className="stats" data-guide="stats">
              {stats.map((s) => (
                <button key={s.label} disabled={blocked} onClick={() => s.tab && nav.push({ name: 'follows', userId, tab: s.tab })}>
                  <b>{count(blocked ? 0 : s.value)}</b>
                  <small>{t(s.label)}</small>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="profile-bio">
          {pronouns && <small>{pronouns}</small>}
          {bio && <p>{bio}</p>}
          {u.link && (
            <span className="profile-link">
              <LinkIcon size={14} /> {u.link}
            </span>
          )}
        </div>

        <div className="profile-buttons">
          {own ? (
            <>
              <button className="btn" onClick={() => nav.push({ name: 'editProfile' })} data-guide="editProfile">
                {t('editProfile')}
              </button>
              <button className="btn" onClick={share}>
                {t('shareProfile')}
              </button>
            </>
          ) : (
            <>
              <FollowButton userId={userId} />
              {!blocked && (
                <button className="btn" onClick={() => nav.push({ name: 'chat', userId })} data-guide="message">
                  {t('message')}
                </button>
              )}
            </>
          )}
        </div>

        <div className="profile-tabs" data-guide="profileTabs">
          {(
            [
              ['grid', Grid],
              ['reels', Reels],
              ['reposts', Repost],
              ['tagged', Tagged],
            ] as const
          ).map(([id, Icon]) => (
            <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)} aria-label={id}>
              <Icon size={24} />
            </button>
          ))}
        </div>

        {shown.length ? (
          <PostGrid title="posts" posts={shown} />
        ) : tab === 'grid' ? (
          <Empty icon={<Camera size={48} />} title={t('noPosts')}>
            {own && (
              <button className="link-btn" onClick={() => create('post')}>
                {t('firstPost')}
              </button>
            )}
          </Empty>
        ) : tab === 'reels' ? (
          <Empty icon={<Reels size={48} />} title={t('noReels')} />
        ) : tab === 'reposts' ? (
          <Empty icon={<Repost size={48} />} title={t('noReposts')} />
        ) : (
          <Empty icon={<Tagged size={48} />} title={t('noTagged')} />
        )}
      </div>

      {sheet === 'avatar' && <AvatarSheet onClose={() => setSheet(null)} />}
      {sheet === 'menu' && (
        <Sheet onClose={() => setSheet(null)}>
          <div className="menu">
            <Row icon={<UserX />} danger label={t(blocked ? 'unblock' : 'block')} onClick={() => (blocked ? (toggleBlock(userId), setSheet(null)) : setSheet('block'))} />
            <Row icon={<Warning />} danger label={t('report')} onClick={() => (toast(t('reported')), setSheet(null))} />
            <Row icon={<Bookmark />} label={t('copyLink')} onClick={() => (share(), setSheet(null))} />
          </div>
        </Sheet>
      )}
      {sheet === 'block' && (
        <Dialog
          title={t('blockQ', { u: u.username })}
          text={t('blockHint')}
          action={t('block')}
          onClose={() => setSheet(null)}
          onAction={() => {
            toggleBlock(userId)
            setSheet(null)
            toast(t('blockedToast'))
          }}
        />
      )}
    </div>
  )
}

export function EditProfile() {
  useGuideScreen('editProfile')
  const { update, user } = useStore()
  const me = useMe()
  const t = useT()
  const [picking, setPicking] = useState(false)
  const [username, setUsername] = useState(me.username)
  const problem = usernameError(username)
  const set = <K extends keyof Me>(key: K, value: Me[K]) => update((d) => void (d.me![key] = value))

  const field = (key: 'name' | 'pronouns' | 'link', label: 'fullName' | 'pronouns' | 'link', max: number) => (
    <label data-guide={`field-${key}`}>
      <small>{t(label)}</small>
      <input value={me[key]} maxLength={max} placeholder={t(label)} onChange={(e) => set(key, e.target.value)} />
    </label>
  )

  return (
    <div className="screen">
      <TopBar title={t('editProfile')} />
      <div className="scroll">
        <div className="edit-avatar">
          <Avatar src={user(ME).avatar} size={90} />
          <button className="link-btn" onClick={() => setPicking(true)} data-guide="changePhoto">
            {t('changePhoto')}
          </button>
        </div>
        <div className="form">
          {field('name', 'fullName', 30)}
          <label data-guide="field-username">
            <small>{t('username')}</small>
            <input
              value={username}
              maxLength={24}
              autoCapitalize="none"
              onChange={(e) => {
                const v = e.target.value.toLowerCase().replace(USERNAME_RE, '')
                setUsername(v)
                if (!usernameError(v)) set('username', v)
              }}
            />
          </label>
          {problem && <p className="error">{t(problem)}</p>}
          {field('pronouns', 'pronouns', 20)}
          <label data-guide="field-bio">
            <small>
              {t('bio')} · {me.bio.length}/150
            </small>
            <textarea rows={3} value={me.bio} maxLength={150} placeholder={t('bio')} onChange={(e) => set('bio', e.target.value)} />
          </label>
          {field('link', 'link', 60)}
          <label data-guide="field-gender">
            <small>{t('gender')}</small>
            <select value={me.gender} onChange={(e) => set('gender', e.target.value as Me['gender'])}>
              <option value="">—</option>
              <option value="female">{t('female')}</option>
              <option value="male">{t('male')}</option>
              <option value="hidden">{t('hidden')}</option>
            </select>
          </label>
          <p className="muted center-text">✓ {t('autosave')}</p>
        </div>
      </div>
      {picking && <AvatarSheet onClose={() => setPicking(false)} />}
    </div>
  )
}

export function Follows({ userId, tab: initial }: { userId: string; tab: 'followers' | 'following' }) {
  useGuideScreen('follows')
  const { data, user } = useStore()
  const t = useT()
  const [tab, setTab] = useState(initial)
  // To'qima akkauntlarning ro'yxati: faqat siz bilan bog'liq aloqalar ko'rsatiladi
  const ids = userId === ME ? data[tab] : tab === 'followers' ? (data.following.includes(userId) ? [ME] : []) : data.followers.includes(userId) ? [ME] : []

  return (
    <div className="screen">
      <TopBar title={user(userId).username} />
      <div className="text-tabs">
        {(['followers', 'following'] as const).map((k) => (
          <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>
            {t(k === 'following' ? 'followingTab' : 'followers')}
          </button>
        ))}
      </div>
      <div className="scroll">
        {ids.map((id) => (
          <UserRow key={id} userId={id} right={<FollowButton userId={id} small />} />
        ))}
        {!ids.length && <Empty icon="👥" title={t('empty')} />}
      </div>
    </div>
  )
}
