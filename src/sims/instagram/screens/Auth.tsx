import { useState, type ReactNode } from 'react'
import { useGuideScreen } from '../../../simulator/guide'
import { useSettings } from '../../../simulator/settings'
import { LANGS } from '../../../simulator/i18n'
import { ACCOUNTS } from '../data/seed'
import { useT, type Key } from '../i18n'
import { ME, uid, useStore } from '../store'
import type { SignupDraft } from '../types'
import { Back } from '../components/icons'
import { AvatarSheet } from '../components/sheets'
import { Avatar, useToast } from '../components/ui'

export const USERNAME_RE = /[^a-z0-9._]/g
export const usernameError = (name: string): Key | null =>
  name.length < 3 ? 'usernameShort' : name === ME || ACCOUNTS.some((a) => a.id === name) ? 'usernameTaken' : null

export function Welcome() {
  const { data, update } = useStore()
  const t = useT()
  const toast = useToast()
  const { lang, set } = useSettings()
  const [signing, setSigning] = useState(data.signup.step > 0)
  if (signing && !data.me) return <Signup onExit={() => setSigning(false)} />
  return <Login lang={lang} onLang={() => set({ lang: LANGS[(LANGS.indexOf(lang) + 1) % 3] })} onCreate={() => setSigning(true)} onLogin={() => (data.me ? update((d) => void (d.loggedIn = true)) : toast(t('noAccountYet')))} />
}

function Login({ lang, onLang, onCreate, onLogin }: { lang: string; onLang: () => void; onCreate: () => void; onLogin: () => void }) {
  useGuideScreen('welcome')
  const { data } = useStore()
  const t = useT()
  return (
    <div className="auth">
      <button className="auth-lang" onClick={onLang}>
        {{ uz: "O'zbekcha", ru: 'Русский', en: 'English' }[lang]} ⌄
      </button>
      <h1 className="wordmark big">Instagram</h1>
      {data.me ? (
        <div className="auth-form">
          <span className="auth-avatar">
            <Avatar src={data.me.avatar} size={96} />
          </span>
          <button className="btn primary wide" onClick={onLogin} data-guide="continue">
            {t('continueAs', { u: data.me.username })}
          </button>
        </div>
      ) : (
        <form className="auth-form" onSubmit={(e) => (e.preventDefault(), onLogin())}>
          <input placeholder={t('loginField')} autoComplete="off" />
          <input type="password" placeholder={t('password')} autoComplete="new-password" />
          <button className="btn primary wide">{t('login')}</button>
        </form>
      )}
      <div className="auth-bottom">
        <p className="sim-note">{t('simNote')}</p>
        {!data.me && (
          <button className="btn outline wide" onClick={onCreate} data-guide="createAccount">
            {t('createAccount')}
          </button>
        )}
      </div>
    </div>
  )
}

const STEPS = ['contact', 'password', 'birthday', 'name', 'username', 'terms'] as const

function Signup({ onExit }: { onExit: () => void }) {
  const { data, update } = useStore()
  const draft = data.signup
  const step = STEPS[Math.min(draft.step, STEPS.length - 1)]
  const go = (n: number) => (n < 0 ? onExit() : update((d) => void (d.signup.step = n)))
  return <Step key={step} step={step} draft={draft} go={go} />
}

function Step({ step, draft, go }: { step: (typeof STEPS)[number]; draft: SignupDraft; go: (n: number) => void }) {
  useGuideScreen(`signup.${step}`)
  const { update } = useStore()
  const t = useT()
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const set = (key: Exclude<keyof SignupDraft, 'step'>, value: string) => update((d) => void (d.signup[key] = value))
  const today = new Date().toISOString().slice(0, 10)

  let valid = true
  let error: Key | null = null
  let body: ReactNode
  const hint: Key | null = step === 'terms' ? null : `${step}Hint`

  if (step === 'contact') {
    const v = draft.contact.trim()
    valid = /^\S+@\S+\.\S+$/.test(v) || /^\+?[\d\s]{7,15}$/.test(v)
    if (v && !valid) error = 'contactError'
    body = <input data-guide="field" value={draft.contact} onChange={(e) => set('contact', e.target.value)} placeholder={t('contactField')} autoComplete="off" />
  } else if (step === 'password') {
    const kinds = [/[a-zа-я]/i, /\d/, /[^a-zа-я\d]/i].filter((r) => r.test(password)).length
    const level = password.length < 6 ? 1 : kinds >= 3 && password.length >= 8 ? 3 : kinds >= 2 ? 2 : 1
    valid = password.length >= 6
    body = (
      <>
        <div className="with-button" data-guide="field">
          <input type={visible ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t('password')} autoComplete="new-password" />
          <button type="button" className="link-btn" onClick={() => setVisible(!visible)}>
            {t(visible ? 'hide' : 'show')}
          </button>
        </div>
        {password && (
          <div className={`strength s${level}`}>
            <i />
            <i />
            <i />
            <small>{t((['weak', 'medium', 'strong'] as const)[level - 1])}</small>
          </div>
        )}
      </>
    )
  } else if (step === 'birthday') {
    valid = draft.birthday >= '1920-01-01' && draft.birthday < today
    if (draft.birthday && !valid) error = 'birthdayError'
    body = <input data-guide="field" type="date" min="1920-01-01" max={today} value={draft.birthday} onChange={(e) => set('birthday', e.target.value)} aria-label={t('birthday')} />
  } else if (step === 'name') {
    valid = draft.name.trim().length > 0
    body = <input data-guide="field" value={draft.name} maxLength={30} onChange={(e) => set('name', e.target.value)} placeholder={t('fullName')} autoComplete="off" />
  } else if (step === 'username') {
    const problem = usernameError(draft.username)
    valid = !problem
    if (draft.username) error = problem
    body = (
      <>
        <input data-guide="field" value={draft.username} maxLength={24} onChange={(e) => set('username', e.target.value.toLowerCase().replace(USERNAME_RE, ''))} placeholder={t('username')} autoComplete="off" autoCapitalize="none" />
        {valid && <p className="ok">{t('usernameFree')}</p>}
      </>
    )
  } else {
    body = (
      <ul className="rules" data-guide="field">
        <li>🤝 {t('rule1')}</li>
        <li>🔒 {t('rule2')}</li>
        <li>🧑‍🧒 {t('rule3')}</li>
      </ul>
    )
  }

  const submit = () => {
    if (!valid) return
    if (step !== 'terms') return go(STEPS.indexOf(step) + 1)
    update((d) => {
      const s = d.signup
      d.me = { contact: s.contact.trim(), birthday: s.birthday, name: s.name.trim(), username: s.username, bio: '', link: '', pronouns: '', gender: '', avatar: '', isPrivate: false }
      d.loggedIn = true
      d.onboarding = true
      d.notices.unshift({ id: uid(), kind: 'welcome', userId: 'tabiat.olami', at: Date.now(), read: false })
    })
  }

  return (
    <div className="auth step">
      <button className="icon-btn" onClick={() => go(STEPS.indexOf(step) - 1)} aria-label="←">
        <Back />
      </button>
      <form onSubmit={(e) => (e.preventDefault(), submit())}>
        <div className="step-dots">
          {STEPS.map((s, i) => (
            <i key={s} className={i <= STEPS.indexOf(step) ? 'on' : ''} />
          ))}
        </div>
        <h2>{t(`${step}Title`)}</h2>
        {hint && <p className="muted">{t(hint)}</p>}
        {body}
        {error && <p className="error">{t(error)}</p>}
        <button className="btn primary wide" disabled={!valid} data-guide="next">
          {t(step === 'terms' ? 'agree' : 'next')}
        </button>
      </form>
    </div>
  )
}

export function Onboarding() {
  useGuideScreen('signup.photo')
  const { data, update } = useStore()
  const t = useT()
  const [picking, setPicking] = useState(false)
  const finish = () => update((d) => void (d.onboarding = false))
  const avatar = data.me!.avatar
  return (
    <div className="auth step center">
      <h2>{t('addPhoto')}</h2>
      <p className="muted">{t('addPhotoHint')}</p>
      <button onClick={() => setPicking(true)} data-guide="photo">
        <Avatar src={avatar} size={160} />
      </button>
      <div className="auth-bottom">
        {avatar ? (
          <button className="btn primary wide" onClick={finish} data-guide="finish">
            {t('done')}
          </button>
        ) : (
          <button className="btn primary wide" onClick={() => setPicking(true)}>
            {t('choosePhoto')}
          </button>
        )}
        <button className="link-btn" onClick={avatar ? () => setPicking(true) : finish}>
          {t(avatar ? 'choosePhoto' : 'skip')}
        </button>
      </div>
      {picking && <AvatarSheet onClose={() => setPicking(false)} />}
    </div>
  )
}
