import { useEffect, useRef, useState } from 'react'
import { SceneContent } from './SceneContent'
import { scenes } from '../data/scenes'
import type { SceneProps } from '../scenes/types'

export function sceneDuration(id: string, letter: string) {
  const durations: Record<string, number> = {
    countdown: 7, celebration: 9, flower: 17, wishes: 47, heart: 9, gift: 10,
    letter: Math.max(30, Math.ceil(letter.trim().split(/\s+/).length / 135 * 60) + 5)
  }
  return durations[id] ?? 0
}

export function ScenePlayer({ index, messages, audio, paused, next, restart }: {
  index: number; messages: SceneProps['m']; audio: SceneProps['audio']; paused: boolean
  next: () => void; restart: () => void
}) {
  const [time, setTime] = useState(0)
  const elapsed = useRef(0)
  const duration = sceneDuration(scenes[index].id, messages.letter)
  useEffect(() => {
    if (!duration || paused) return
    let last = performance.now()
    const timer = window.setInterval(() => {
      const now = performance.now()
      if (!document.hidden) elapsed.current += Math.min(now - last, 250)
      last = now
      const seconds = elapsed.current / 1000
      setTime(seconds)
      if (seconds >= duration) { window.clearInterval(timer); next() }
    }, 100)
    return () => window.clearInterval(timer)
  }, [duration, paused, next])
  return <SceneContent index={index} m={messages} audio={audio} time={time} paused={paused} next={next} restart={restart}/>
}
