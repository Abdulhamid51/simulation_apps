import { useState } from 'react'
import { useGuideScreen } from '../../../simulator/guide'
import { ART_KEYS, FILTERS, art, imageUrl } from '../data/art'
import { looksPersonal, useT } from '../i18n'
import { useNav } from '../nav'
import { ME, useStore } from '../store'
import type { CreateDraft } from '../types'
import { Camera, Close, Multi, Pin } from '../components/icons'
import { Avatar, FileButton, Picture, TopBar, useToast } from '../components/ui'

export function Create() {
  const { data, update, user, publish } = useStore()
  const nav = useNav()
  const t = useT()
  const toast = useToast()
  const { draft } = data
  const story = draft.mode === 'story'
  const step = draft.photos.length ? Math.min(draft.step, story ? 1 : 2) : 0
  useGuideScreen(step === 0 ? `create.pick.${draft.mode}` : story ? 'create.story' : step === 1 ? 'create.filter' : 'create.caption')
  const [multi, setMulti] = useState(draft.photos.length > 1)
  const [page, setPage] = useState(0)

  const edit = (fn: (d: CreateDraft) => void) => update((d) => fn(d.draft))
  const current = draft.photos[Math.min(page, draft.photos.length - 1)]

  const select = (src: string) => {
    const index = draft.photos.findIndex((p) => p.src === src)
    if (multi && !story) {
      if (index >= 0) {
        setPage(0)
        return edit((d) => void d.photos.splice(index, 1))
      }
      if (draft.photos.length >= 5) return toast(t('maxPhotos'))
      setPage(draft.photos.length)
      return edit((d) => void d.photos.push({ src, filter: 'none' }))
    }
    setPage(0)
    edit((d) => void (d.photos = [{ src, filter: 'none' }]))
  }

  const share = () => {
    publish()
    toast(t(story ? 'storyShared' : 'shared'))
    nav.go('home')
  }

  const uploads = draft.photos.map((p) => p.src).filter((s) => !s.startsWith('art:'))

  return (
    <div className="screen create">
      <TopBar
        title={t(story ? 'newStory' : 'newPost')}
        onBack={step ? () => edit((d) => void (d.step = step - 1)) : nav.back}
        right={
          step < (story ? 1 : 2) && (
            <button className="link-btn" disabled={!draft.photos.length} onClick={() => edit((d) => void (d.step = step + 1))} data-guide="next">
              {t('next')}
            </button>
          )
        }
      />

      {step === 0 && (
        <>
          <div className="preview">{current ? <Picture photo={current} /> : <p>{t('pickHint')}</p>}</div>
          <div className="gallery-bar">
            <strong>{t('gallery')}</strong>
            {!story && (
              <button
                className={`chip ${multi ? 'on' : ''}`}
                data-guide="multi"
                onClick={() => {
                  setMulti(!multi)
                  if (multi) edit((d) => void (d.photos = d.photos.slice(0, 1)))
                }}
              >
                <Multi size={16} /> {t('multi')}
              </button>
            )}
          </div>
          <div className="scroll">
            <div className="grid four" data-guide="gallery">
              <FileButton className="upload-tile" onImage={select} guide="upload">
                <Camera size={30} />
                <small>{t('fromDevice')}</small>
              </FileButton>
              {[...uploads, ...ART_KEYS.map(art)].map((src) => {
                const index = draft.photos.findIndex((p) => p.src === src)
                return (
                  <button key={src} className={index >= 0 ? 'selected' : ''} onClick={() => select(src)} aria-pressed={index >= 0}>
                    <img src={imageUrl(src)} alt="" />
                    {index >= 0 && multi && !story && <i>{index + 1}</i>}
                  </button>
                )
              })}
            </div>
          </div>
          <div className="mode-switch" data-guide="mode">
            {(['post', 'story'] as const).map((m) => (
              <button
                key={m}
                className={draft.mode === m ? 'on' : ''}
                onClick={() =>
                  edit((d) => {
                    d.mode = m
                    if (m === 'story') d.photos = d.photos.slice(0, 1)
                  })
                }
              >
                {t(m === 'post' ? 'postWord' : 'storyWord')}
              </button>
            ))}
          </div>
        </>
      )}

      {step === 1 && !story && (
        <div className="filter-step">
          <div className="carousel" onScroll={(e) => setPage(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
            {draft.photos.map((p, i) => (
              <Picture key={i} photo={p} />
            ))}
          </div>
          <div className="filters" data-guide="filters">
            {FILTERS.map((f) => (
              <button key={f.name} className={current.filter === f.css ? 'on' : ''} onClick={() => edit((d) => d.photos.forEach((p) => (p.filter = f.css)))}>
                <small>{f.name}</small>
                <Picture photo={{ src: current.src, filter: f.css }} />
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 1 && story && (
        <div className="story-edit">
          <div className="story-canvas">
            <Picture photo={current} />
            <input data-guide="storyText" value={draft.storyText} maxLength={60} placeholder={t('storyText')} onChange={(e) => edit((d) => void (d.storyText = e.target.value))} />
          </div>
          <div className="filters">
            {FILTERS.map((f) => (
              <button key={f.name} className={current.filter === f.css ? 'on' : ''} onClick={() => edit((d) => void (d.photos[0].filter = f.css))}>
                <small>{f.name}</small>
                <Picture photo={{ src: current.src, filter: f.css }} />
              </button>
            ))}
          </div>
          {looksPersonal(draft.storyText) && <p className="warning">{t('personalWarning')}</p>}
          <button className="story-share" onClick={share} data-guide="publish">
            <Avatar src={user(ME).avatar} size={28} /> {t('yourStory')}
          </button>
        </div>
      )}

      {step === 2 && (
        <>
          <div className="scroll caption-step">
            <div className="thumbs">
              {draft.photos.map((p, i) => (
                <Picture key={i} photo={p} />
              ))}
            </div>
            <textarea data-guide="caption" rows={4} maxLength={500} value={draft.caption} placeholder={t('caption')} onChange={(e) => edit((d) => void (d.caption = e.target.value))} />
            {looksPersonal(`${draft.caption} ${draft.location}`) && <p className="warning">{t('personalWarning')}</p>}
            <label className="field-row" data-guide="location">
              <Pin />
              <input value={draft.location} maxLength={40} placeholder={t('addLocation')} onChange={(e) => edit((d) => void (d.location = e.target.value))} />
              {draft.location && (
                <button className="icon-btn" onClick={() => edit((d) => void (d.location = ''))} aria-label="✕">
                  <Close size={16} />
                </button>
              )}
            </label>
            <div className="field-row" data-guide="audience">
              <span>{t('audience')}</span>
              <button className="muted" onClick={() => nav.push({ name: 'settings' })}>
                {t(data.me!.isPrivate ? 'followersOnly' : 'everyone')} ›
              </button>
            </div>
          </div>
          <div className="bottom-action">
            <button className="btn primary wide" onClick={share} data-guide="publish">
              {t('share')}
            </button>
          </div>
        </>
      )}
    </div>
  )
}
