import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { loadData, removeData, saveData } from '../../simulator/storage'
import type { Text } from '../../simulator/i18n'
import { ACCOUNTS, BOT_COMMENTS, BOT_REPLIES, STRANGER, STRANGER_REPLY, seed } from './data/seed'
import type { Account, Data, Me, Post } from './types'

export const STORAGE_KEY = 'instagram'
export const ME = 'me'
export const clearInstagram = () => removeData(STORAGE_KEY)

export const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)]

interface Store {
  data: Data
  /** Ma'lumotni o'zgartirish: fn ichida nusxani to'g'ridan-to'g'ri tahrirlang */
  update: (fn: (d: Data) => void) => void
  user: (id: string) => Account
  /** Bloklanmagan postlar, yangisi birinchi */
  posts: Post[]
  typing: string[]
  toggleLike: (postId: string, only?: boolean) => void
  toggleFollow: (userId: string) => void
  addComment: (postId: string, text: string) => void
  sendMessage: (userId: string, text: string) => void
  publish: () => void
  toggleBlock: (userId: string) => void
}

const Ctx = createContext<Store | null>(null)
export const useStore = () => useContext(Ctx)!
/** Ro'yxatdan o'tgandan keyingi ekranlarda ishlatiladi */
export const useMe = () => useStore().data.me as Me

export function StoreProvider({ children, fallback }: { children: ReactNode; fallback: ReactNode }) {
  const [data, setData] = useState<Data | null>(null)
  const [typing, setTyping] = useState<string[]>([])
  const timers = useRef(new Set<number>())

  useEffect(() => {
    let alive = true
    loadData<Data>(STORAGE_KEY).then((saved) => alive && setData(saved?.version === 1 ? saved : seed()))
    return () => {
      alive = false
    }
  }, [])

  // Yozish paytida har harfda saqlamaslik uchun kichik kechikish; sahifa yopilsa darhol saqlanadi.
  useEffect(() => {
    if (!data) return
    const flush = () => saveData(STORAGE_KEY, data)
    const id = setTimeout(flush, 250)
    window.addEventListener('pagehide', flush)
    return () => {
      clearTimeout(id)
      window.removeEventListener('pagehide', flush)
    }
  }, [data])

  useEffect(() => {
    const set = timers.current
    return () => set.forEach(clearTimeout)
  }, [])

  const later = useCallback((ms: number, fn: () => void) => {
    const id = window.setTimeout(() => {
      timers.current.delete(id)
      fn()
    }, ms)
    timers.current.add(id)
  }, [])

  const update = useCallback((fn: (d: Data) => void) => {
    setData((prev) => {
      if (!prev) return prev
      const next = structuredClone(prev)
      fn(next)
      return next
    })
  }, [])

  const actions = useMemo(() => {
    const findPost = (d: Data, id: string) => d.posts.find((p) => p.id === id)

    return {
      toggleLike(postId: string, only = false) {
        update((d) => {
          const p = findPost(d, postId)
          if (!p || (only && p.liked)) return
          p.liked = !p.liked
          p.likes += p.liked ? 1 : -1
        })
      },

      toggleFollow(userId: string) {
        update((d) => {
          if (d.following.includes(userId)) d.following = d.following.filter((id) => id !== userId)
          else d.following.push(userId)
        })
        // Bir ozdan keyin do'st ham obuna bo'ladi
        later(2500, () =>
          update((d) => {
            if (!d.following.includes(userId) || d.followers.includes(userId) || userId === STRANGER) return
            d.followers.push(userId)
            d.notices.unshift({ id: uid(), kind: 'follow', userId, at: Date.now(), read: false })
          }),
        )
      },

      addComment(postId: string, text: string) {
        update((d) => {
          findPost(d, postId)?.comments.push({ id: uid(), authorId: ME, text, at: Date.now(), liked: false, likes: 0 })
        })
      },

      sendMessage(userId: string, text: string) {
        update((d) => {
          let chat = d.chats.find((c) => c.userId === userId)
          if (!chat) d.chats.push((chat = { userId, messages: [], unread: false }))
          chat.messages.push({ id: uid(), fromMe: true, text, at: Date.now(), liked: false })
          chat.unread = false
        })
        setTyping((t) => [...t, userId])
        later(1800, () => {
          setTyping((t) => {
            const i = t.indexOf(userId)
            return t.filter((_, k) => k !== i)
          })
          const reply: Text = userId === STRANGER ? STRANGER_REPLY : pick(BOT_REPLIES)
          const id = uid()
          update((d) => {
            if (d.blocked.includes(userId)) return
            const chat = d.chats.find((c) => c.userId === userId)
            chat?.messages.push({ id, fromMe: false, text: reply, at: Date.now(), liked: false })
            if (chat) chat.unread = true
          })
        })
      },

      publish() {
        const postId = uid()
        let isPost = false
        update((d) => {
          const { draft } = d
          if (!draft.photos.length) return
          isPost = draft.mode === 'post'
          if (isPost) {
            d.posts.unshift({
              id: postId, authorId: ME, kind: 'post', photos: draft.photos, caption: draft.caption.trim(),
              location: draft.location.trim(), likes: 0, liked: false, saved: false, reposted: false,
              hideLikes: false, commentsOff: false, comments: [], at: Date.now(),
            })
          } else {
            d.stories.push({ id: postId, authorId: ME, photo: draft.photos[0], text: draft.storyText.trim(), at: Date.now(), seen: false, liked: false })
          }
          d.draft = { mode: draft.mode, step: 0, photos: [], caption: '', location: '', storyText: '' }
        })
        // Do'stlar postga asta-sekin munosabat bildiradi
        const friends = ACCOUNTS.filter((a) => a.id !== STRANGER)
        const first = pick(friends)
        const second = pick(friends.filter((a) => a !== first))
        const reply = pick(BOT_COMMENTS)
        const commentId = uid()
        later(3000, () =>
          update((d) => {
            const p = findPost(d, postId)
            if (!p || d.blocked.includes(first.id)) return
            p.likes += 1
            d.notices.unshift({ id: `${postId}-l`, kind: 'like', userId: first.id, postId, at: Date.now(), read: false })
          }),
        )
        later(6000, () =>
          update((d) => {
            const p = findPost(d, postId)
            if (!p || p.commentsOff || d.blocked.includes(second.id)) return
            p.likes += 1
            p.comments.push({ id: commentId, authorId: second.id, text: reply, at: Date.now(), liked: false, likes: 0 })
            d.notices.unshift({ id: `${postId}-c`, kind: 'comment', userId: second.id, postId, text: reply, at: Date.now(), read: false })
          }),
        )
      },

      toggleBlock(userId: string) {
        update((d) => {
          if (d.blocked.includes(userId)) {
            d.blocked = d.blocked.filter((id) => id !== userId)
          } else {
            d.blocked.push(userId)
            d.following = d.following.filter((id) => id !== userId)
            d.followers = d.followers.filter((id) => id !== userId)
          }
        })
      },
    }
  }, [update, later])

  if (!data) return <>{fallback}</>

  const user = (id: string): Account => {
    if (id === ME) {
      const me = data.me!
      return {
        id: ME, username: me.username, name: me.name, bio: me.bio, avatar: me.avatar, link: me.link,
        isPrivate: me.isPrivate, followers: data.followers.length, following: data.following.length,
      }
    }
    const a = ACCOUNTS.find((x) => x.id === id) ?? ACCOUNTS[0]
    return { ...a, followers: a.followers + (data.following.includes(id) ? 1 : 0) }
  }

  const posts = data.posts
    .filter((p) => !data.blocked.includes(p.authorId) && !data.reported.includes(p.id))
    .sort((a, b) => b.at - a.at)

  return <Ctx.Provider value={{ data, update, user, posts, typing, ...actions }}>{children}</Ctx.Provider>
}
