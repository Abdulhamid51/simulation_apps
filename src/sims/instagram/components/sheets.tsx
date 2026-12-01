import { useRef, useState } from 'react'
import { useGuideScreen } from '../../../simulator/guide'
import { ART_KEYS, art, imageUrl } from '../data/art'
import { ACCOUNTS, STRANGER } from '../data/seed'
import { count, looksPersonal, useAgo, useT } from '../i18n'
import { useNav } from '../nav'
import { ME, uid, useStore } from '../store'
import type { Post } from '../types'
import { Bookmark, CommentIcon, Heart, LinkIcon, Plus, Trash, UserX, Warning, Camera } from './icons'
import { Avatar, Dialog, Empty, FileButton, Row, Sheet, useToast } from './ui'

const EMOJI = ['❤️', '🙌', '🔥', '👏', '😢', '😍', '😮', '😂']

export function CommentsSheet({ postId, onClose }: { postId: string; onClose: () => void }) {
  useGuideScreen('comments')
  const { data, update, user, addComment } = useStore()
  const { tr, openProfile } = useNav()
  const t = useT()
  const ago = useAgo()
  const [text, setText] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const post = data.posts.find((p) => p.id === postId)
  if (!post) return null
  const comments = post.comments.filter((c) => !data.blocked.includes(c.authorId))

  const edit = (commentId: string, fn: 'like' | 'delete') =>
    update((d) => {
      const p = d.posts.find((x) => x.id === postId)!
      if (fn === 'delete') p.comments = p.comments.filter((c) => c.id !== commentId)
      else {
        const c = p.comments.find((x) => x.id === commentId)!
        c.liked = !c.liked
        c.likes += c.liked ? 1 : -1
      }
    })

  return (
    <Sheet title={t('comments')} onClose={onClose} tall>
      <div className="sheet-body">
        {post.commentsOff ? (
          <Empty icon={<CommentIcon size={48} />} title={t('commentsDisabled')} />
        ) : comments.length === 0 ? (
          <Empty icon={<CommentIcon size={48} />} title={t('noComments')} text={t('startConversation')} />
        ) : (
          comments.map((c) => {
            const u = user(c.authorId)
            return (
              <div className="comment" key={c.id}>
                <button onClick={() => (onClose(), openProfile(u.id))}>
                  <Avatar src={u.avatar} size={36} />
                </button>
                <div>
                  <small>
                    <strong>{u.username}</strong> {ago(c.at)}
                  </small>
                  <p>{tr(c.text)}</p>
                  <div className="comment-actions">
                    <button onClick={() => (setText(`@${u.username} `), input.current?.focus())}>{t('reply')}</button>
                    {(c.authorId === ME || post.authorId === ME) && <button onClick={() => edit(c.id, 'delete')}>{t('delete')}</button>}
                  </div>
                </div>
                <button className={`comment-like ${c.liked ? 'liked' : ''}`} onClick={() => edit(c.id, 'like')} aria-label="like">
                  <Heart size={16} fill={c.liked} />
                  <small>{c.likes || ''}</small>
                </button>
              </div>
            )
          })
        )}
      </div>
      {!post.commentsOff && (
        <form
          className="composer"
          onSubmit={(e) => {
            e.preventDefault()
            if (!text.trim()) return
            addComment(postId, text.trim())
            setText('')
          }}
        >
          {looksPersonal(text) && <p className="warning">{t('personalWarning')}</p>}
          <div className="emoji-bar">
            {EMOJI.map((e) => (
              <button type="button" key={e} onClick={() => setText((v) => v + e)}>
                {e}
              </button>
            ))}
          </div>
          <div className="composer-row" data-guide="commentInput">
            <Avatar src={user(ME).avatar} size={38} />
            <input ref={input} value={text} maxLength={300} onChange={(e) => setText(e.target.value)} placeholder={t('addComment')} />
            <button className="link-btn" disabled={!text.trim()}>
              {t('publishComment')}
            </button>
          </div>
        </form>
      )}
    </Sheet>
  )
}

export function ShareSheet({ post, onClose }: { post: Post; onClose: () => void }) {
  useGuideScreen('share')
  const { data, update, user, sendMessage } = useStore()
  const { tr } = useNav()
  const t = useT()
  const toast = useToast()
  const [selected, setSelected] = useState<string[]>([])
  const friends = ACCOUNTS.filter((a) => a.id !== STRANGER && !data.blocked.includes(a.id)).sort(
    (a, b) => Number(data.following.includes(b.id)) - Number(data.following.includes(a.id)),
  )

  return (
    <Sheet title={t('share')} onClose={onClose} tall>
      <div className="sheet-body">
        <div className="share-grid" data-guide="shareGrid">
          {friends.map((a) => (
            <button
              key={a.id}
              className={selected.includes(a.id) ? 'on' : ''}
              aria-pressed={selected.includes(a.id)}
              onClick={() => setSelected((s) => (s.includes(a.id) ? s.filter((x) => x !== a.id) : [...s, a.id]))}
            >
              <Avatar src={a.avatar} size={64} />
              <small>{a.username}</small>
            </button>
          ))}
        </div>
      </div>
      {selected.length > 0 ? (
        <button
          className="btn primary wide"
          onClick={() => {
            selected.forEach((id) => sendMessage(id, `📩 @${user(post.authorId).username}: ${tr(post.caption) || t('post')}`))
            toast(t('sent'))
            onClose()
          }}
        >
          {t('send')}
        </button>
      ) : (
        <div className="share-actions">
          <button
            onClick={() => {
              update((d) => {
                d.stories.push({ id: uid(), authorId: ME, photo: post.photos[0], text: `@${user(post.authorId).username}`, at: Date.now(), seen: false, liked: false })
              })
              toast(t('addedToStory'))
              onClose()
            }}
          >
            <i>
              <Plus />
            </i>
            <small>{t('addToStory')}</small>
          </button>
          <button
            onClick={() => {
              navigator.clipboard?.writeText(`https://example.com/p/${post.id}`).catch(() => {})
              toast(t('linkCopied'))
              onClose()
            }}
          >
            <i>
              <LinkIcon />
            </i>
            <small>{t('copyLink')}</small>
          </button>
        </div>
      )}
    </Sheet>
  )
}

export function PostOptions({ post, onClose }: { post: Post; onClose: () => void }) {
  useGuideScreen(post.authorId === ME ? 'myPostOptions' : 'postOptions')
  const { data, update, user, toggleFollow, toggleBlock } = useStore()
  const t = useT()
  const toast = useToast()
  const [mode, setMode] = useState<'menu' | 'edit' | 'delete' | 'block'>('menu')
  const [caption, setCaption] = useState(typeof post.caption === 'string' ? post.caption : '')
  const [location, setLocation] = useState(typeof post.location === 'string' ? post.location : '')
  const own = post.authorId === ME
  const patch = (fn: (p: Post) => void) => {
    update((d) => fn(d.posts.find((p) => p.id === post.id)!))
    onClose()
  }

  if (mode === 'delete')
    return (
      <Dialog
        title={t('deleteQ')}
        text={t('deleteHint')}
        action={t('delete')}
        onClose={onClose}
        onAction={() => {
          update((d) => {
            d.posts = d.posts.filter((p) => p.id !== post.id)
            d.notices = d.notices.filter((n) => n.postId !== post.id)
          })
          toast(t('deleted'))
          onClose()
        }}
      />
    )

  if (mode === 'block') {
    const name = user(post.authorId).username
    return (
      <Dialog
        title={t('blockQ', { u: name })}
        text={t('blockHint')}
        action={t('block')}
        onClose={onClose}
        onAction={() => {
          toggleBlock(post.authorId)
          toast(t('blockedToast'))
          onClose()
        }}
      />
    )
  }

  return (
    <Sheet onClose={onClose}>
      {mode === 'edit' ? (
        <div className="form">
          <textarea autoFocus rows={4} value={caption} onChange={(e) => setCaption(e.target.value)} placeholder={t('caption')} />
          <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder={t('addLocation')} />
          <button className="btn primary wide" onClick={() => patch((p) => ((p.caption = caption.trim()), (p.location = location.trim())))}>
            {t('save')}
          </button>
        </div>
      ) : (
        <div className="menu" data-guide="postMenu">
          <Row
            icon={<Bookmark fill={post.saved} />}
            label={t('save')}
            onClick={() => {
              patch((p) => (p.saved = true))
              toast(t('savedToast'))
            }}
          />
          {own ? (
            <>
              <Row icon={<CommentIcon />} label={t(post.commentsOff ? 'commentsOn' : 'commentsOff')} onClick={() => patch((p) => (p.commentsOff = !p.commentsOff))} />
              <Row icon={<Heart />} label={t(post.hideLikes ? 'showLikes' : 'hideLikes')} onClick={() => patch((p) => (p.hideLikes = !p.hideLikes))} />
              <Row icon={<Camera />} label={t('editInfo')} onClick={() => setMode('edit')} />
              <Row icon={<Trash />} label={t('delete')} danger onClick={() => setMode('delete')} />
            </>
          ) : (
            <>
              {data.following.includes(post.authorId) && (
                <Row icon={<UserX />} label={t('unfollow')} onClick={() => (toggleFollow(post.authorId), onClose())} />
              )}
              <Row
                icon={<Warning />}
                label={t('report')}
                danger
                onClick={() => {
                  update((d) => void d.reported.push(post.id))
                  toast(t('reported'))
                  onClose()
                }}
              />
              <Row icon={<UserX />} label={t('block')} danger onClick={() => setMode('block')} />
            </>
          )}
        </div>
      )}
    </Sheet>
  )
}

export function AvatarSheet({ onClose }: { onClose: () => void }) {
  useGuideScreen('avatar')
  const { data, update } = useStore()
  const t = useT()
  const choose = (src: string) => {
    update((d) => void (d.me!.avatar = src))
    onClose()
  }
  return (
    <Sheet title={t('changePhoto')} onClose={onClose}>
      <div className="avatar-grid" data-guide="avatarGrid">
        {ART_KEYS.map((k) => (
          <button key={k} onClick={() => choose(art(k))} aria-label={k}>
            <img src={imageUrl(art(k))} alt="" />
          </button>
        ))}
      </div>
      <FileButton className="row" onImage={choose} max={400} guide="avatarUpload">
        <Camera />
        <span>{t('uploadPhoto')}</span>
      </FileButton>
      {data.me?.avatar && <Row icon={<Trash />} label={t('removePhoto')} danger onClick={() => choose('')} />}
    </Sheet>
  )
}

export const likeLabel = (post: Post) => (post.hideLikes ? '' : count(post.likes))
