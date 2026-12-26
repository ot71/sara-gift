import type { SceneProps } from './types'
import { Kicker } from '../components/SceneUI'
import { CinematicTitle, CinematicParagraph } from '../components/CinematicText'
import { MagicArt } from '../components/MagicArt'
import { useMagic } from '../components/MagicContext'
import { saraConfig } from '../config/saraConfig'
import { Sparkles } from 'lucide-react'
import { useEffect, useRef } from 'react'

export default function Scene06({ time, paused }: SceneProps) {
  const { burst } = useMagic()
  const selected = Math.min(saraConfig.compliments.length - 1, Math.floor(time / 2))
  const opened = Array.from({ length: selected + 1 }, (_, i) => i)
  const last = useRef(-1)
  useEffect(() => {
    if (paused || last.current === selected) return
    last.current = selected
    burst({ type: 'petals', intensity: 'low' })
  }, [selected, paused, burst])
  return <div className="split-scene flower-scene">
    <div className="split-copy"><Kicker>LA FLEUR DES COMPLIMENTS</Kicker>
      <CinematicTitle variant="mask">Une fleur de douceur</CinematicTitle>
      <CinematicParagraph>Chaque pétale révèle un mot pour toi.</CinematicParagraph>
      <div className="petal-progress">{opened.length} / {saraConfig.compliments.length} pétales</div>
      <div className="compliment-card">{saraConfig.compliments[selected].text}</div>
    </div>
    <div className="flower-interaction"><MagicArt kind="rose" opened={opened}/>
      {saraConfig.compliments.map((c, i) => <span key={c.title} aria-hidden="true"
        className={'petal-target ' + (opened.includes(i) ? 'opened' : '')}
        style={{ left: (50 + Math.cos(i * Math.PI / 4 - Math.PI / 2) * 43) + '%', top: (50 + Math.sin(i * Math.PI / 4 - Math.PI / 2) * 43) + '%' }}>
        <Sparkles size={16}/></span>)}
    </div>
  </div>
}
