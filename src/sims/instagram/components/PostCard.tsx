import { useRef, useState } from 'react'
import { count, useAgo, useT } from '../i18n'
import { useNav } from '../nav'
import { ME, useStore } from '../store'
import type { Post } from '../types'
import { Bookmark, CommentIcon, Heart, More, Plane, Repost } from './icons'
import { CommentsSheet, PostOptions, ShareSheet, likeLabel } from './sheets'
import { Avatar, Picture, useToast } from './ui'

/** Ikki marta bosishni aniqlaydi (telefonda ham ishlaydi) */
export function useDoubleTap(onDouble: () => void) {
  const last = useRef(0)
  return () => {
    const now = Date.now()
    if (now - last.current < 320) {
      onDouble()
      last.current = 0
    } else last.current = now
  }
}

export function PostCard({ post }: { post: Post }) {
  const { user, update, toggleLike } = useStore()
  const nav = useNav()
  const t = useT()
  const ago = useAgo()
  const toast = useToast()
  const [sheet, setSheet] = useState<'comments' | 'share' | 'options' | null>(null)
  const [page, setPage] = useState(0)
  const [burst, setBurst] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const author = user(post.authorId)
  const caption = nav.tr(post.caption)
  const long = caption.length > 70
  const close = () => setSheet(null)
  const patch = (fn: (p: Post) => void) => update((d) => fn(d.posts.find((p) => p.id === post.id)!))

  const tap = useDoubleTap(() => {
    toggleLike(post.id, true)
    setBurst((b) => b + 1)
  })

  return (
    <article className="post">
      <header>
        <button onClick={() => nav.openProfile(author.id)}>
          <Avatar src={author.avatar} size={34} />
          <span>
            <strong>{author.username}</strong>
            {nav.tr(post.location) && <small>{nav.tr(post.location)}</small>}
          </span>
        </button>
        <button className="icon-btn" onClick={() => setSheet('options')} aria-label="⋯" data-guide="postMore">
          <More />
        </button>
      </header>

      <div className="post-media" data-guide="postMedia">
        <div className="carousel" onClick={tap} onScroll={(e) => setPage(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
          {post.photos.map((photo, i) => (
            <Picture key={i} photo={photo} />
          ))}
        </div>
        {post.photos.length > 1 && (
          <span className="page-count">
            {page + 1}/{post.photos.length}
          </span>
        )}
        {burst > 0 && (
          <span className="burst" key={burst}>
            <Heart size={110} fill />
          </span>
        )}
      </div>

      <div className="actions">
        <button className={post.liked ? 'liked' : ''} onClick={() => toggleLike(post.id)} aria-label="like" aria-pressed={post.liked} data-guide="like">
          <Heart fill={post.liked} />
          <b>{likeLabel(post)}</b>
        </button>
        <button onClick={() => setSheet('comments')} aria-label={t('comments')} data-guide="comment">
          <CommentIcon />
          <b>{post.commentsOff ? '' : count(post.comments.length)}</b>
        </button>
        <button
          className={post.reposted ? 'reposted' : ''}
          disabled={post.authorId === ME}
          aria-label="repost"
          data-guide="repost"
          onClick={() => {
            patch((p) => (p.reposted = !p.reposted))
            toast(t(post.reposted ? 'repostRemoved' : 'reposted'))
          }}
        >
          <Repost />
        </button>
        <button onClick={() => setSheet('share')} aria-label={t('share')} data-guide="share">
          <Plane />
        </button>
        {post.photos.length > 1 && (
          <span className="dots">
            {post.photos.map((_, i) => (
              <i key={i} className={i === page ? 'on' : ''} />
            ))}
          </span>
        )}
        <button className="save" onClick={() => patch((p) => (p.saved = !p.saved))} aria-label={t('save')} aria-pressed={post.saved} data-guide="save">
          <Bookmark fill={post.saved} />
        </button>
      </div>

      <div className="post-text">
        {caption && (
          <p>
            <strong>{author.username}</strong> {long && !expanded ? `${caption.slice(0, 70)}… ` : caption}
            {long && !expanded && (
              <button className="muted" onClick={() => setExpanded(true)}>
                {t('more')}
              </button>
            )}
          </p>
        )}
        <time>{ago(post.at)}</time>
      </div>

      {sheet === 'comments' && <CommentsSheet postId={post.id} onClose={close} />}
      {sheet === 'share' && <ShareSheet post={post} onClose={close} />}
      {sheet === 'options' && <PostOptions post={post} onClose={close} />}
    </article>
  )
}
