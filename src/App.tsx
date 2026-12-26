import { useCallback, useEffect, useState } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { Atmosphere, StarMark } from './components/Atmosphere'
import { ScenePlayer } from './components/ScenePlayer'
import { MagicProvider } from './components/MagicContext'
import { useSceneManager, preview } from './hooks/useSceneManager'
import { useAudio } from './hooks/useAudio'
import { scenes } from './data/scenes'
import { saraConfig } from './config/saraConfig'
import './styles.css'

type Messages = typeof saraConfig.messages
function loadMessages(): Messages {
  if (preview) try {
    const saved = JSON.parse(localStorage.getItem('sara-wow-preview') || 'null')
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
      const merged = { ...saraConfig.messages, ...saved }
      const valid = Object.entries(saraConfig.messages).every(([key, value]) =>
        Array.isArray(value) ? Array.isArray(merged[key]) && merged[key].every((v: unknown) => typeof v === 'string') : typeof merged[key] === 'string')
      if (valid) return merged
    }
  } catch { /* Use the original messages. */ }
  return saraConfig.messages
}

function Experience() {
  const manager = useSceneManager()
  const { index, go } = manager
  const scene = scenes[index], film = scene.id === 'final'
  const audio = useAudio(saraConfig.music.volume, film)
  const [messages] = useState(loadMessages)
  const [paused, setPaused] = useState(false)
  const next = useCallback(() => go(index + 1), [go, index])
  const restart = useCallback(() => { setPaused(false); go(0, true) }, [go])
  const start = useCallback(() => { setPaused(false); go(1) }, [go])
  useEffect(() => { document.title = 'Sara 2027 — Une surprise' }, [])
  const canPause = index > 0 && index < scenes.length - 1

  return <div className={'app-shell film-shell theme-' + scene.theme + ' scene-' + (index + 1)}>
    <Atmosphere night={scene.theme === 'night'}/>
    <header className="site-header">
      <div className="brand"><span className="brand-mark"><StarMark size={22}/></span><span>SARA</span><i/><small>2027</small></div>
      <div className="header-center">UNE SURPRISE POUR TOI</div>
      <div className="header-actions">
        {canPause && <button className="header-button" onClick={() => setPaused(p => !p)} aria-label={paused ? 'Reprendre le film' : 'Mettre le film en pause'}>
          {paused ? <Play size={18}/> : <Pause size={18}/>}<span>{paused ? 'Reprendre' : 'Pause'}</span>
        </button>}
        {film && <button className="header-button" disabled={paused} onClick={() => {
          if (!audio.playing) void audio.play()
          else audio.setMuted(!audio.muted)
        }} aria-label={!audio.playing ? 'Écouter Bent Nass' : audio.muted ? 'Rétablir la musique' : 'Couper la musique'}>
          {audio.playing && !audio.muted ? <Volume2 size={18}/> : <VolumeX size={18}/>}<span>Musique</span>
        </button>}
      </div>
    </header>
    <main className="experience-main" id="experience">
      <section key={index + '-' + manager.revision} className="scene-body scene-enter">
        <ScenePlayer index={index} messages={messages} audio={audio} paused={paused}
          next={index === 0 ? start : next} restart={restart}/>
      </section>
    </main>
    <footer className="film-footer" aria-label="Progression du film">
      <div className="film-progress" role="progressbar" aria-label="Progression du film"
        aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(index / (scenes.length - 1) * 100)}>
        <span style={{ width: (index / (scenes.length - 1) * 100) + '%' }}/>
      </div>
    </footer>
    <div ref={manager.veil} className="transition-veil" aria-hidden="true"><div className="tunnel-ring"/><StarMark size={52}/></div>
  </div>
}
export default function App() { return <MagicProvider><Experience/></MagicProvider> }
