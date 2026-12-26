import type { SceneProps } from './types'
import { Kicker } from '../components/SceneUI'
import { CinematicTitle, CinematicParagraph } from '../components/CinematicText'
import { useMagic } from '../components/MagicContext'
import { HeartField } from '../components/HeartField'
import { useEffect, useRef } from 'react'

export default function Scene09({ m, time, paused }: SceneProps) {
  const formed = time >= 2
  const { burst } = useMagic()
  const fired = useRef(false)
  useEffect(() => {
    if (formed && !paused && !fired.current) {
      fired.current = true
      burst({ type: 'hearts', intensity: 'high' })
    }
  }, [formed, paused, burst])
  return <div className="split-scene heart-scene">
    <div className="split-copy"><Kicker>LE CŒUR DE LUMIÈRE</Kicker>
      <CinematicTitle variant="depth">Un cœur de lumière</CinematicTitle>
      {m.heart.map((line, i) => <CinematicParagraph key={line} delay={i * .15}>{line}</CinematicParagraph>)}
    </div>
    <div className="heart-visual"><div className="heart-trigger"><HeartField formed={formed}/></div></div>
  </div>
}
