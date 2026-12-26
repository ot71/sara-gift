import type { SceneProps } from './types'
import { Kicker } from '../components/SceneUI'
import { CinematicTitle, CinematicParagraph } from '../components/CinematicText'
import { useMagic } from '../components/MagicContext'
import { saraConfig } from '../config/saraConfig'
import { Sparkles } from 'lucide-react'
import { useEffect, useRef } from 'react'

export default function Scene08({ time, paused }: SceneProps) {
  const { burst } = useMagic()
  const selected = Math.min(saraConfig.wishes.length - 1, Math.floor(time / 3))
  const last = useRef(-1)
  useEffect(() => {
    if (paused || last.current === selected) return
    last.current = selected
    burst({ type: 'stars', intensity: 'low' })
  }, [selected, paused, burst])
  return <div className="wishes-scene"><Kicker>LE CIEL DES VŒUX</Kicker>
    <CinematicTitle variant="light" glow>Le ciel des vœux</CinematicTitle>
    <CinematicParagraph>Les étoiles s’allument une à une pour toi.</CinematicParagraph>
    <div className="wish-sky" aria-hidden="true">{saraConfig.wishes.map((w, i) =>
      <span key={w} className={'wish-star ' + (i <= selected ? 'opened' : '')}
        style={{ '--x': (6 + (i * 37) % 88) + '%', '--y': (13 + (i * 29) % 73) + '%', '--i': i } as React.CSSProperties}>
        <Sparkles size={i % 3 === 0 ? 32 : 23}/></span>)}</div>
    <div className="wish-card">{saraConfig.wishes[selected]}</div>
    <span className="wish-count">{selected + 1} / {saraConfig.wishes.length} étoiles</span>
  </div>
}
