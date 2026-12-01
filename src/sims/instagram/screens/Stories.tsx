import { useEffect, useState } from 'react'
import { useGuideScreen } from '../../../simulator/guide'
import { useSettings } from '../../../simulator/settings'
import { useAgo, useT } from '../i18n'
import { useNav } from '../nav'
import { ME, useStore } from '../store'
import { Close, Heart, Plane, Trash } from '../components/icons'
import { Avatar, Picture, useToast } from '../components/ui'
import { useStoryUsers } from './Home'

export function Stories({ userId }: { userId: string }) {
  const { data, update, user, sendMessage } = useStore()
  const nav = useNav()
  const t = useT()
  const ago = useAgo()
  const toast = useToast()
  const { guide } = useSettings()
  useGuideScreen(userId === ME ? 'myStory' : 'stories')
  // Tartib ochilgan paytda muzlatiladi
  const live = useStoryUsers()
  const [order] = useState(() => (userId === ME ? [ME] : live.map((u) => u.id)))
  const [pos, setPos] = useState({ user: userId, index: 0 })
  const [reply, setReply] = useState('')
  const [focused, setFocused] = useState(false)

  const list = data.stories.filter((s) => s.authorId === pos.user).sort((a, b) => a.at - b.at)
  const index = Math.min(pos.index, list.length - 1)
  const story = list[index]

  useEffect(() => {
    if (story && !story.seen) update((d) => void (d.stories.find((s) => s.id === story.id)!.seen = true))
  }, [story, update])

  if (!story) return null
  const author = user(pos.user)

  const step = (dir: 1 | -1) => {
    const next = index + dir
    if (next >= 0 && next < list.length) return setPos({ user: pos.user, index: next })
    const other = order[order.indexOf(pos.user) + dir]
    if (other) setPos({ user: other, index: 0 })
    else if (dir === 1) nav.back()
  }

  return (
    <div className="screen story-view">
      <Picture photo={story.photo} className="story-bg" />
      <button className="story-zone left" onClick={() => step(-1)} aria-label="‹" />
      <button className="story-zone right" onClick={() => step(1)} aria-label="›" data-guide="storyNext" />

      <div className="story-top">
        <div className={`story-bars ${focused || guide ? 'paused' : ''}`}>
          {list.map((s, i) => (
            <span key={s.id}>
              <i className={i < index ? 'full' : i === index ? 'active' : ''} onAnimationEnd={() => step(1)} />
            </span>
          ))}
        </div>
        <div className="story-head">
          <Avatar src={author.avatar} size={34} />
          <strong>{pos.user === ME ? t('yourStory') : author.username}</strong>
          <small>{ago(story.at)}</small>
          <button className="icon-btn" onClick={nav.back} aria-label="✕" data-guide="close">
            <Close />
          </button>
        </div>
      </div>

      {story.text && <p className="story-caption">{story.text}</p>}

      <div className="story-bottom">
        {pos.user === ME ? (
          <button
            className="story-delete"
            data-guide="storyDelete"
            onClick={() => {
              update((d) => void (d.stories = d.stories.filter((s) => s.id !== story.id)))
              toast(t('deleted'))
              if (list.length === 1) nav.back()
            }}
          >
            <Trash size={20} /> {t('deleteStory')}
          </button>
        ) : (
          <form
            data-guide="storyReply"
            onSubmit={(e) => {
              e.preventDefault()
              if (!reply.trim()) return
              sendMessage(pos.user, reply.trim())
              setReply('')
              toast(t('sent'))
            }}
          >
            <input value={reply} placeholder={t('replyTo', { u: author.username })} onChange={(e) => setReply(e.target.value)} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />
            <button
              type="button"
              className={`icon-btn ${story.liked ? 'liked' : ''}`}
              aria-label="like"
              onClick={() => update((d) => void (d.stories.find((s) => s.id === story.id)!.liked = !story.liked))}
            >
              <Heart fill={story.liked} />
            </button>
            <button className="icon-btn" aria-label={t('send')}>
              <Plane />
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
