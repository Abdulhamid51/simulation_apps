import { useEffect, useRef, useState } from 'react'
import { useGuideScreen } from '../../../simulator/guide'
import { ACCOUNTS, STRANGER } from '../data/seed'
import { looksPersonal, useAgo, useT } from '../i18n'
import { useNav } from '../nav'
import { useMe, useStore } from '../store'
import type { Message } from '../types'
import { useDoubleTap } from '../components/PostCard'
import { Compose, Down, Heart, Plane, Search as SearchIcon } from '../components/icons'
import { Avatar, Dialog, Empty, Sheet, TopBar, UserRow, useToast } from '../components/ui'

export function Messages() {
  useGuideScreen('messages')
  const { data, user, typing } = useStore()
  const nav = useNav()
  const t = useT()
  const ago = useAgo()
  const me = useMe()
  const [query, setQuery] = useState('')
  const [composing, setComposing] = useState(false)

  const chats = data.chats
    .filter((c) => !data.blocked.includes(c.userId) && c.messages.length && user(c.userId).username.includes(query.trim().toLowerCase()))
    .sort((a, b) => b.messages.at(-1)!.at - a.messages.at(-1)!.at)

  return (
    <div className="screen">
      <header className="topbar spread">
        <h1 className="handle">
          {me.username} <Down size={16} />
        </h1>
        <button className="icon-btn" onClick={() => setComposing(true)} aria-label={t('newMessage')} data-guide="compose">
          <Compose />
        </button>
      </header>
      <div className="search-bar">
        <label className="search-field">
          <SearchIcon size={18} />
          <input value={query} placeholder={t('search')} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </div>
      <div className="scroll">
        <div className="section-head">
          <strong>{t('messages')}</strong>
        </div>
        <div data-guide="chatList">
          {chats.map((c) => {
            const last = c.messages.at(-1)!
            const preview = typing.includes(c.userId) ? t('typing') : `${last.fromMe ? `${t('you')}: ` : ''}${nav.tr(last.text)}`
            return (
              <div key={c.userId} className={c.unread ? 'unread' : ''}>
                <UserRow
                  userId={c.userId}
                  onClick={() => nav.push({ name: 'chat', userId: c.userId })}
                  sub={
                    <>
                      <span className="ellipsis">{preview}</span> · {ago(last.at)}
                    </>
                  }
                  right={c.unread && <i className="blue-dot" />}
                />
              </div>
            )
          })}
        </div>
        {!chats.length && <Empty icon={<Plane size={48} />} title={t('noMessages')} />}
      </div>
      {composing && <NewMessage onClose={() => setComposing(false)} />}
    </div>
  )
}

function NewMessage({ onClose }: { onClose: () => void }) {
  useGuideScreen('newMessage')
  const { data } = useStore()
  const { push } = useNav()
  const t = useT()
  return (
    <Sheet title={t('newMessage')} onClose={onClose} tall>
      <div className="sheet-body">
        {ACCOUNTS.filter((a) => a.id !== STRANGER && !data.blocked.includes(a.id)).map((a) => (
          <UserRow
            key={a.id}
            userId={a.id}
            onClick={() => {
              onClose()
              push({ name: 'chat', userId: a.id })
            }}
          />
        ))}
      </div>
    </Sheet>
  )
}

function Bubble({ message, chatId }: { message: Message; chatId: string }) {
  const { update } = useStore()
  const { tr } = useNav()
  const tap = useDoubleTap(() =>
    update((d) => {
      const m = d.chats.find((c) => c.userId === chatId)!.messages.find((x) => x.id === message.id)!
      m.liked = !m.liked
    }),
  )
  return (
    <button className="bubble" onClick={tap}>
      {tr(message.text)}
      {message.liked && <i>❤️</i>}
    </button>
  )
}

export function ChatScreen({ userId }: { userId: string }) {
  const stranger = userId === STRANGER
  useGuideScreen(stranger ? 'chat.stranger' : 'chat')
  const { data, update, user, typing, sendMessage, toggleBlock } = useStore()
  const nav = useNav()
  const t = useT()
  const toast = useToast()
  const [text, setText] = useState('')
  const [confirm, setConfirm] = useState(false)
  const list = useRef<HTMLDivElement>(null)
  const u = user(userId)
  const chat = data.chats.find((c) => c.userId === userId)
  const blocked = data.blocked.includes(userId)
  const length = chat?.messages.length ?? 0
  const busy = typing.includes(userId)

  useEffect(() => {
    if (list.current) list.current.scrollTop = list.current.scrollHeight
  }, [length, busy])

  useEffect(() => {
    if (chat?.unread) update((d) => void (d.chats.find((c) => c.userId === userId)!.unread = false))
  }, [chat?.unread, update, userId])

  const send = (value: string) => {
    sendMessage(userId, value)
    setText('')
  }

  return (
    <div className="screen chat">
      <TopBar
        title={
          <button className="chat-title" onClick={() => nav.openProfile(userId)}>
            <Avatar src={u.avatar} size={32} />
            <span>
              <strong>{nav.tr(u.name)}</strong>
              <small>{u.username}</small>
            </span>
          </button>
        }
      />
      <div className="scroll messages" ref={list}>
        <div className="chat-intro">
          <Avatar src={u.avatar} size={90} />
          <strong>{nav.tr(u.name)}</strong>
          <small>{u.username}</small>
          <button className="btn small" onClick={() => nav.openProfile(userId)}>
            {t('viewProfile')}
          </button>
        </div>
        {chat?.messages.map((m) => (
          <div key={m.id} className={`msg ${m.fromMe ? 'mine' : ''}`}>
            {!m.fromMe && <Avatar src={u.avatar} size={28} />}
            <Bubble message={m} chatId={userId} />
          </div>
        ))}
        {busy && <p className="typing">{u.username} {t('typing')}</p>}
      </div>

      {stranger && !blocked && !data.following.includes(userId) && (
        <div className="stranger" data-guide="stranger">
          <p>⚠️ {t('strangerWarn')}</p>
          <div>
            <button className="btn small danger-text" onClick={() => setConfirm(true)} data-guide="block">
              {t('block')}
            </button>
            <button className="btn small" onClick={() => toast(t('reported'))}>
              {t('report')}
            </button>
          </div>
        </div>
      )}

      {blocked ? (
        <div className="stranger">
          <p>{t('youBlocked')}</p>
          <button className="btn small" onClick={() => toggleBlock(userId)}>
            {t('unblock')}
          </button>
        </div>
      ) : (
        <form
          className="chat-input"
          onSubmit={(e) => {
            e.preventDefault()
            if (text.trim()) send(text.trim())
          }}
        >
          {looksPersonal(text) && <p className="warning">{t('personalWarning')}</p>}
          <div data-guide="messageInput">
            <input value={text} maxLength={500} placeholder={t('messagePlaceholder')} onChange={(e) => setText(e.target.value)} />
            {text.trim() ? (
              <button className="send" aria-label={t('send')}>
                <Plane size={20} />
              </button>
            ) : (
              <button type="button" className="icon-btn" aria-label="❤️" onClick={() => send('❤️')}>
                <Heart />
              </button>
            )}
          </div>
        </form>
      )}

      {confirm && (
        <Dialog
          title={t('blockQ', { u: u.username })}
          text={t('blockHint')}
          action={t('block')}
          onClose={() => setConfirm(false)}
          onAction={() => {
            toggleBlock(userId)
            setConfirm(false)
            toast(t('blockedToast'))
          }}
        />
      )}
    </div>
  )
}
