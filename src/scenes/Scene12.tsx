import type { SceneProps } from './types'
import { Kicker } from '../components/SceneUI'
import { FilmCredits } from '../components/FilmCredits'
import { useEffect, useRef } from 'react'

export default function Scene12({ m, next, audio, paused }: SceneProps) {
  const audioRef = useRef(audio)
  audioRef.current = audio
  useEffect(() => {
    if (paused) { audioRef.current.pause(); return }
    void audioRef.current.play()
    return () => audioRef.current.pause()
  }, [paused])
  return <div className="closing-scene">
    <Kicker>LE GRAND FINAL</Kicker>
    <FilmCredits messages={m} cinematic paused={paused} onComplete={next}/>
  </div>
}
