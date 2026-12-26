import type { SceneProps } from './types'
import { Kicker } from '../components/SceneUI'
import { CinematicTitle, CinematicParagraph } from '../components/CinematicText'
import { MagicArt } from '../components/MagicArt'
import { useMagic } from '../components/MagicContext'
import { useEffect, useRef } from 'react'

export default function Scene03({ m, time, paused, audio }: SceneProps) {
  const { burst } = useMagic()
  const celebrated = time >= 1.2
  const fired = useRef(false)
  useEffect(() => {
    if (!celebrated || paused || fired.current) return
    fired.current = true
    audio.sound('firework')
    burst({ type: 'firework', intensity: 'high', duration: 3000 })
    const timer = window.setTimeout(() => burst({ type: 'petals', intensity: 'high', duration: 1800 }), 350)
    return () => window.clearTimeout(timer)
  }, [celebrated, paused, burst, audio])
  return <div className="celebration-scene centered-scene">
    <Kicker>LA GRANDE CÉLÉBRATION</Kicker>
    <div className="celebration-orb"><MagicArt kind="sphere"/></div>
    <CinematicTitle variant="depth" glow>{celebrated ? 'Bonne année, Sara !' : 'Sara, prépare-toi…'}</CinematicTitle>
    {celebrated && <CinematicParagraph>{m.celebration}</CinematicParagraph>}
  </div>
}
