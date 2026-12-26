import type { SceneProps } from './types'
import { Kicker } from '../components/SceneUI'
import { CinematicTitle, CinematicParagraph } from '../components/CinematicText'

export default function Scene02({ m, time }: SceneProps) {
  const count = Math.max(0, 3 - Math.floor(time / 1.5))
  return <div className="countdown-scene centered-scene">
    <Kicker>LE TEMPS DES SURPRISES</Kicker>
    <CinematicTitle variant="light">Le temps des surprises</CinematicTitle>
    <div className="glass-countdown" aria-label={count ? String(count) : '2027'}>
      <div className="glass-unit"><div className="glass-cube"><span className="cube-number" key={count}>{count || '2027'}</span></div></div>
    </div>
    {m.countdown.map((line, i) => <CinematicParagraph key={line} delay={i * .12}>{line}</CinematicParagraph>)}
  </div>
}
