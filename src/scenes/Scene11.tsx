import type { SceneProps } from './types'
import { Kicker } from '../components/SceneUI'
import { CinematicTitle, CinematicParagraph } from '../components/CinematicText'
import { MagicArt } from '../components/MagicArt'
import { useMagic } from '../components/MagicContext'
import { useEffect, useRef } from 'react'

export default function Scene11({ m, time, paused }: SceneProps) {
  const open = time >= 1.5
  const { burst } = useMagic()
  const fired = useRef(false)
  useEffect(() => {
    if (open && !paused && !fired.current) {
      fired.current = true
      burst({ type: 'stars', intensity: 'low' })
    }
  }, [open, paused, burst])
  return <div className={'split-scene letter-scene ' + (open ? 'letter-open' : '')}>
    <div className="split-copy"><Kicker>LA LETTRE SECRÈTE</Kicker>
      <CinematicTitle variant="mask">Une lettre pour Sara</CinematicTitle>
      {open ? <div className="letter-paper">{m.letter.split('\n\n').map((p, i) =>
        <CinematicParagraph key={i} delay={Math.min(i, 7) * .1}>{p}</CinematicParagraph>)}</div>
        : <CinematicParagraph>Quelques lumières, quelques photos, quelques mots…</CinematicParagraph>}
    </div>
    <MagicArt kind="letter" open={open}/>
  </div>
}
