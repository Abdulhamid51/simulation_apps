import { useGuideScreen } from '../../../simulator/guide'
import { ACCOUNTS, STRANGER } from '../data/seed'
import { useT } from '../i18n'
import { useNav } from '../nav'
import { ME, useStore } from '../store'
import { Check, Heart, Plus } from '../components/icons'
import { PostCard } from '../components/PostCard'
import { Avatar, FollowButton } from '../components/ui'

/** Hikoyasi bor akkauntlar: avval ko'rilmaganlar */
export function useStoryUsers() {
  const { data } = useStore()
  const ids = [...new Set(data.stories.filter((s) => s.authorId !== ME && !data.blocked.includes(s.authorId)).map((s) => s.authorId))]
  const unseen = (id: string) => data.stories.some((s) => s.authorId === id && !s.seen)
  return ids.sort((a, b) => Number(unseen(b)) - Number(unseen(a))).map((id) => ({ id, unseen: unseen(id) }))
}

export function useStartCreate() {
  const { update } = useStore()
  const { push } = useNav()
  return (mode: 'post' | 'story') => {
    update((d) => {
      if (d.draft.mode !== mode) d.draft = { ...d.draft, mode, step: 0 }
    })
    push({ name: 'create' })
  }
}

export function Home() {
  useGuideScreen('home')
  const { data, posts, user } = useStore()
  const nav = useNav()
  const t = useT()
  const create = useStartCreate()
  const stories = useStoryUsers()
  const mine = data.stories.filter((s) => s.authorId === ME)
  const feed = posts.filter((p) => p.kind === 'post')
  const suggestions = ACCOUNTS.filter((a) => a.id !== STRANGER && !data.following.includes(a.id) && !data.blocked.includes(a.id)).slice(0, 5)
  const unread = data.notices.some((n) => !n.read)

  const suggestionBlock = suggestions.length > 0 && (
    <section className="suggestions" data-guide="suggestions">
      <h3>{t('suggested')}</h3>
      <div>
        {suggestions.map((a) => (
          <div className="suggestion" key={a.id}>
            <button onClick={() => nav.openProfile(a.id)}>
              <Avatar src={a.avatar} size={84} />
              <strong>{a.username}</strong>
              <small>{nav.tr(a.name)}</small>
            </button>
            <FollowButton userId={a.id} small />
          </div>
        ))}
      </div>
    </section>
  )

  return (
    <div className="screen">
      <header className="home-bar">
        <button className="icon-btn" onClick={() => create('post')} aria-label={t('newPost')} data-guide="create">
          <Plus />
        </button>
        <h1 className="wordmark">Instagram</h1>
        <button className="icon-btn badge-host" onClick={() => nav.push({ name: 'notifications' })} aria-label={t('notifications')} data-guide="notifications">
          <Heart />
          {unread && <i className="dot" />}
        </button>
      </header>

      <div className="scroll">
        <div className="stories" data-guide="stories">
          <div className="story-item">
            <button onClick={() => (mine.length ? nav.push({ name: 'stories', userId: ME }) : create('story'))}>
              <Avatar src={user(ME).avatar} size={70} ring={mine.length ? (mine.some((s) => !s.seen) ? 'new' : 'seen') : undefined} />
            </button>
            <button className="story-add" onClick={() => create('story')} aria-label={t('newStory')} data-guide="addStory">
              +
            </button>
            <small>{t('yourStory')}</small>
          </div>
          {stories.map(({ id, unseen }) => (
            <button className="story-item" key={id} onClick={() => nav.push({ name: 'stories', userId: id })}>
              <Avatar src={user(id).avatar} size={70} ring={unseen ? 'new' : 'seen'} />
              <small>{user(id).username}</small>
            </button>
          ))}
        </div>

        {feed.map((post, i) => (
          <div key={post.id}>
            <PostCard post={post} />
            {i === 1 && suggestionBlock}
          </div>
        ))}

        <div className="caught-up">
          <span>
            <Check />
          </span>
          <strong>{t('caughtUp')}</strong>
          <p>{t('caughtUpHint')}</p>
        </div>
      </div>
    </div>
  )
}
