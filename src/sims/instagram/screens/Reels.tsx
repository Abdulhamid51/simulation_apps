import { useState } from 'react'
import { useGuideScreen } from '../../../simulator/guide'
import { count, useT } from '../i18n'
import { useNav } from '../nav'
import { useStore } from '../store'
import type { Post } from '../types'
import { useDoubleTap } from '../components/PostCard'
import { Bookmark, Camera, CommentIcon, Heart, More, Music, Plane } from '../components/icons'
import { CommentsSheet, PostOptions, ShareSheet, likeLabel } from '../components/sheets'
import { Avatar, FollowButton, Picture } from '../components/ui'
import { useStartCreate } from './Home'

function Reel({ post }: { post: Post }) {
  const { user, update, toggleLike } = useStore()
  const nav = useNav()
  const t = useT()
  const [sheet, setSheet] = useState<'comments' | 'share' | 'options' | null>(null)
  const [burst, setBurst] = useState(0)
  const [paused, setPaused] = useState(false)
  const author = user(post.authorId)
  const close = () => setSheet(null)
  const double = useDoubleTap(() => {
    toggleLike(post.id, true)
    setBurst((b) => b + 1)
  })

  return (
    <section className={`reel ${paused ? 'paused' : ''}`}>
      <div
        className="reel-media"
        data-guide="reelMedia"
        onClick={() => {
          setPaused((p) => !p)
          double()
        }}
      >
        <Picture photo={post.photos[0]} className="reel-backdrop" />
        <Picture photo={post.photos[0]} className="reel-video" />
        {paused && <span className="play">▶</span>}
        {burst > 0 && (
          <span className="burst" key={burst}>
            <Heart size={110} fill />
          </span>
        )}
      </div>
      <div className="reel-side">
        <button className={post.liked ? 'liked' : ''} onClick={() => toggleLike(post.id)} aria-label="like" data-guide="like">
          <Heart size={30} fill={post.liked} />
          <small>{likeLabel(post)}</small>
        </button>
        <button onClick={() => setSheet('comments')} aria-label={t('comments')} data-guide="comment">
          <CommentIcon size={30} />
          <small>{count(post.comments.length)}</small>
        </button>
        <button onClick={() => setSheet('share')} aria-label={t('share')} data-guide="share">
          <Plane size={30} />
        </button>
        <button onClick={() => update((d) => void (d.posts.find((p) => p.id === post.id)!.saved = !post.saved))} aria-label={t('save')}>
          <Bookmark size={30} fill={post.saved} />
        </button>
        <button onClick={() => setSheet('options')} aria-label="⋯" data-guide="postMore">
          <More size={30} />
        </button>
      </div>
      <div className="reel-info">
        <div>
          <button onClick={() => nav.openProfile(author.id)}>
            <Avatar src={author.avatar} size={36} />
            <strong>{author.username}</strong>
          </button>
          <FollowButton userId={author.id} small />
        </div>
        <p>{nav.tr(post.caption)}</p>
        <small>
          <Music size={14} /> {author.username} · {t('originalAudio')}
        </small>
      </div>
      {sheet === 'comments' && <CommentsSheet postId={post.id} onClose={close} />}
      {sheet === 'share' && <ShareSheet post={post} onClose={close} />}
      {sheet === 'options' && <PostOptions post={post} onClose={close} />}
    </section>
  )
}

export function Reels() {
  useGuideScreen('reels')
  const { posts } = useStore()
  const t = useT()
  const create = useStartCreate()
  return (
    <div className="screen reels">
      <header>
        <h1>{t('reels')}</h1>
        <button className="icon-btn" onClick={() => create('story')} aria-label={t('newStory')}>
          <Camera />
        </button>
      </header>
      <div className="reel-list">
        {posts
          .filter((p) => p.kind === 'reel')
          .map((p) => (
            <Reel key={p.id} post={p} />
          ))}
      </div>
    </div>
  )
}
