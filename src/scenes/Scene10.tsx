import type { SceneProps } from './types'
import { Kicker } from '../components/SceneUI'
import { CinematicTitle, CinematicParagraph } from '../components/CinematicText'
import { MagicArt } from '../components/MagicArt'
import { useMagic } from '../components/MagicContext'
import { useEffect, useRef } from 'react'

export default function Scene10({ m, time, paused }: SceneProps) {
  const open = time >= 1.8
  const { burst } = useMagic()
  const fired = useRef(false)
  useEffect(() => {
    if (open && !paused && !fired.current) {
      fired.current = true
      burst({ type: 'champagne', intensity: 'high', duration: 2600 })
    }
  }, [open, paused, burst])
  return <div className="split-scene gift-scene">
    <div className="split-copy"><Kicker>LE CADEAU CHAMPAGNE</Kicker>
      <CinematicTitle variant="light">Un cadeau pour toi</CinematicTitle>
      <CinematicParagraph>{open ? m.gift : 'J’ai gardé une dernière petite surprise pour toi.'}</CinematicParagraph>
    </div>
    <MagicArt kind="gift" open={open}/>
  </div>
}
