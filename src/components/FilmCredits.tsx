import { useCallback, useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw, BookOpen, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { saraConfig } from '../config/saraConfig'
import { useReducedMotion } from '../hooks/useReducedMotion'

type Messages = typeof saraConfig.messages

function CreditText({ messages, dialog = false }: { messages: Messages; dialog?: boolean }) {
  const Title = dialog ? 'h2' : 'h1'
  const ClosingTitle = dialog ? 'h3' : 'h2'
  return <div className="credits-copy">
    <div className="credits-label">GÉNÉRIQUE DE FIN</div>
    <Title>{messages.final[0]}</Title>
    {messages.credits.map((line, i) => line.startsWith('### ')
      ? <h3 className="credits-section-title" key={i}>{line.slice(4)}</h3>
      : <p key={i}>{line.split(/([*][*][^*]+[*][*]|[*][^*]+[*])/g).map((part, j) =>
        part.startsWith('**') && part.endsWith('**') ? <strong key={j}>{part.slice(2, -2)}</strong>
          : part.startsWith('*') && part.endsWith('*') ? <em key={j}>{part.slice(1, -1)}</em> : part
      )}</p>)}
    <div className="credits-ending">
      <span aria-hidden="true">✧</span>
      <ClosingTitle>{messages.final[1]}</ClosingTitle>
      {messages.finalClosing.map((line, i) => <p key={i}>{line}</p>)}
      {messages.final[2] && <p><strong>{messages.final[2]}</strong></p>}
      {messages.finalSignature && <p className="credits-signature">{messages.finalSignature}</p>}
      <small>FIN</small>
    </div>
  </div>
}

export function FilmCredits({ messages, onPlaybackChange, cinematic = false, paused = false, onComplete }: { messages: Messages; onPlaybackChange?: (playing: boolean) => void; cinematic?: boolean; paused?: boolean; onComplete?: () => void }) {
  const reduced = useReducedMotion()
  const words = [...messages.credits, ...messages.final, ...messages.finalClosing, messages.finalSignature].join(' ').trim().split(/\s+/).length
  const duration = Math.max(90000, Math.round(words / 135 * 60000))
  const [playing, setPlaying] = useState(true)
  const active = playing && !paused
  const [progress, setProgress] = useState(0)
  const [frame, setFrame] = useState({ index: 0, previous: -1 })
  const frameIndex = useRef(0)
  const [filmRevision, setFilmRevision] = useState(0)
  const reading = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const elapsed = useRef(0)
  const playingRef = useRef(playing)
  playingRef.current = playing

  const updateFrame = useCallback((p: number) => {
    const index = Math.min(saraConfig.photos.length - 1, Math.max(0, Math.floor(p * saraConfig.photos.length)))
    if (index !== frameIndex.current) {
      const previous = frameIndex.current
      frameIndex.current = index
      setFrame({ index, previous })
    }
  }, [])

  const renderAt = useCallback((p: number) => {
    const el = reading.current
    if (el) el.scrollTop = Math.max(0, el.scrollHeight - el.clientHeight) * p
  }, [])

  useEffect(() => {
    if (!active) return
    const timer = window.setInterval(() => {
      if (document.hidden) return
      const next = (frameIndex.current + 1) % saraConfig.photos.length
      updateFrame((next + 0.02) / saraConfig.photos.length)
    }, reduced ? 8000 : 5000)
    return () => window.clearInterval(timer)
  }, [active, reduced, updateFrame, filmRevision])
  useEffect(() => {
    if (!active) return
    let frame = 0, last = 0, reported = -1, lastScroll = -1
    const tick = (now: number) => {
      if (!last) last = now
      if (!document.hidden) elapsed.current = Math.min(duration, elapsed.current + Math.min(now - last, 100))
      last = now
      const p = elapsed.current / duration
      const position = reduced ? Math.floor(p * 20) / 20 : p
      if (!reduced || position !== lastScroll) { renderAt(position); lastScroll = position }
      const step = Math.floor(p * 100)
      if (step !== reported) { reported = step; setProgress(step) }
      if (p >= 1) { updateFrame(1); setPlaying(false); onPlaybackChange?.(false); onComplete?.(); return }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, reduced, cinematic, duration, renderAt, updateFrame, onPlaybackChange, onComplete])
  useEffect(() => {
    const resize = () => renderAt(elapsed.current / duration)
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [duration, renderAt])

  const seek = (p: number) => {
    const clamped = Math.max(0, Math.min(1, p))
    elapsed.current = clamped * duration
    setProgress(Math.round(clamped * 100))
    updateFrame(clamped)
    renderAt(clamped)
  }
  const pause = () => { setPlaying(false); onPlaybackChange?.(false) }
  const toggle = () => {
    if (!playing && elapsed.current >= duration) seek(0)
    setPlaying(!playing)
    onPlaybackChange?.(!playing)
  }
  const replay = () => { seek(0); setPlaying(true); onPlaybackChange?.(true) }
  const onScroll = () => {
    if (playingRef.current && !paused) return
    const el = reading.current
    if (!el) return
    const max = el.scrollHeight - el.clientHeight
    const p = max > 0 ? el.scrollTop / max : 0
    elapsed.current = p * duration
    setProgress(Math.round(p * 100))
    updateFrame(p)
  }
  const showText = () => { pause(); dialog.current?.showModal() }
  const showFrame = (index: number) => {
    updateFrame((index + 0.02) / saraConfig.photos.length)
    setFilmRevision(n => n + 1)
  }
  const photo = saraConfig.photos[frame.index]
  const previousPhoto = saraConfig.photos[frame.previous]
  useEffect(() => {
    const next = saraConfig.photos[frame.index + 1]
    if (next) { const image = new Image(); image.src = next.src }
  }, [frame.index])

  return <div className="film-credits">
    <div className="credits-stage">
      <figure className={'credits-film ' + (active ? 'is-playing' : 'is-paused')}>
        <div className="credits-frame">
          {previousPhoto && <img className="credits-frame-previous" src={previousPhoto.src} alt="" aria-hidden="true"/>}
          <img key={photo.id} className="credits-frame-current" src={photo.src} alt={photo.title} draggable={false}/>
        </div>
        <figcaption className="credits-film-caption">
          {!cinematic && <button type="button" aria-label="Photo précédente" disabled={frame.index === 0} onClick={() => showFrame(frame.index - 1)}><ChevronLeft size={17}/></button>}
          <span><small>PLAN {String(frame.index + 1).padStart(2, '0')} / {String(saraConfig.photos.length).padStart(2, '0')}</small><strong>{photo.title}</strong></span>
          {!cinematic && <button type="button" aria-label="Photo suivante" disabled={frame.index === saraConfig.photos.length - 1} onClick={() => showFrame(frame.index + 1)}><ChevronRight size={17}/></button>}
        </figcaption>
      </figure>
      <div className="credits-reading" ref={reading} tabIndex={0} role="region" aria-label="Message de fin défilant"
        onWheel={cinematic ? undefined : pause} onTouchStart={cinematic ? undefined : pause} onKeyDown={e => {
          if (cinematic) return
          e.stopPropagation()
          if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(e.key)) pause()
        }} onScroll={onScroll}>
        <CreditText messages={messages}/>
      </div>
    </div>
    {!cinematic && <div className="credits-controls">
      <button className="credits-control" onClick={toggle} aria-label={playing ? 'Pause du générique' : 'Lire le générique'}>
        {playing ? <Pause size={17}/> : <Play size={17}/>}<span>{playing ? 'Pause' : 'Lecture'}</span>
      </button>
      <button className="credits-control" onClick={replay}><RotateCcw size={17}/><span>Revoir</span></button>
      <label className="credits-progress"><span className="sr-only">Position du générique</span>
        <input type="range" min="0" max="100" value={progress} onChange={e => { pause(); seek(Number(e.target.value) / 100) }}/>
      </label>
      <button className="credits-control" onClick={showText}><BookOpen size={17}/><span>Lire le message</span></button>
    </div>}
    {!cinematic && reduced && <p className="credits-help">Les photos défilent automatiquement. Fais défiler le message à ton rythme.</p>}
    <dialog className="credits-dialog" aria-label="Le message de fin" ref={dialog} onClick={e => {
      if (e.target === e.currentTarget) dialog.current?.close()
    }}>
      <div className="credits-dialog-top"><span>Le message de fin</span>
        <button className="round-button" aria-label="Fermer le message" onClick={() => dialog.current?.close()}><X size={17}/></button>
      </div>
      <CreditText messages={messages} dialog/>
    </dialog>
  </div>
}
