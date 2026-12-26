import type { saraConfig } from '../config/saraConfig'
import type { useAudio } from '../hooks/useAudio'
export type SceneProps = {
  m: typeof saraConfig.messages
  next: () => void
  restart: () => void
  audio: ReturnType<typeof useAudio>
  time: number
  paused: boolean
}
