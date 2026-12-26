import { useCallback, useEffect, useRef, useState } from 'react'

export type MusicMode = 'soundtrack' | 'piano' | 'cinema' | 'celebration'
export type SoundEffect = 'star' | 'gift' | 'firework' | 'rose'
const chords = [[48,55,59,64],[45,52,59,60],[41,48,55,60],[43,50,57,59],[48,55,62,64],[40,47,55,59],[41,48,57,60],[43,50,55,62]]
const melody = [76,0,74,71,72,0,71,67,69,72,0,76,74,0,71,69,76,79,0,74,71,0,67,71,72,0,69,67,74,71,0,67]
type Engine = { ctx: AudioContext; master: GainNode; reverb: ConvolverNode; timer: number; step: number; next: number }

export function useAudio(volumeDefault: number, soundtrackAllowed: boolean) {
  const ref = useRef<Engine | null>(null)
  const track = useRef<HTMLAudioElement | null>(null)
  const attempt = useRef(0)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(volumeDefault)
  const [mode, setMode] = useState<MusicMode>('soundtrack')
  const [available, setAvailable] = useState(true)

  const engine = useCallback(() => {
    if (ref.current) return ref.current
    const ctx = new AudioContext(), master = ctx.createGain(), reverb = ctx.createConvolver()
    const impulse = ctx.createBuffer(2, ctx.sampleRate * 2, ctx.sampleRate)
    for (let c = 0; c < 2; c++) {
      const data = impulse.getChannelData(c)
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3) * .35
    }
    reverb.buffer = impulse
    const wet = ctx.createGain()
    wet.gain.value = .28
    reverb.connect(wet); wet.connect(master); master.gain.value = 0; master.connect(ctx.destination)
    return ref.current = { ctx, master, reverb, timer: 0, step: 0, next: 0 }
  }, [])

  const note = useCallback((e: Engine, midi: number, at: number, level: number, length: number, pad = false) => {
    const amp = e.ctx.createGain()
    amp.gain.setValueAtTime(0, at)
    amp.gain.linearRampToValueAtTime(level, at + (pad ? .18 : .018))
    amp.gain.exponentialRampToValueAtTime(.0001, at + length)
    amp.connect(e.master); amp.connect(e.reverb)
    for (const [ratio, amount] of [[1,1],[2,.22],[3,.07],[4.01,.035]]) {
      const osc = e.ctx.createOscillator(), gain = e.ctx.createGain()
      osc.type = 'sine'; osc.frequency.value = 440 * Math.pow(2, (midi - 69) / 12) * ratio
      gain.gain.value = amount; osc.connect(gain); gain.connect(amp)
      osc.onended = () => { osc.disconnect(); gain.disconnect() }
      osc.start(at); osc.stop(at + length + .05)
    }
    window.setTimeout(() => amp.disconnect(), (length + 1) * 1000)
  }, [])

  const pause = useCallback(() => {
    attempt.current++
    track.current?.pause()
    const e = ref.current
    if (e) { clearInterval(e.timer); e.master.gain.setTargetAtTime(0, e.ctx.currentTime, .06) }
    setPlaying(false)
  }, [])

  const startSoundtrack = useCallback(async () => {
    const current = ++attempt.current
    setMode('soundtrack')
    const e = ref.current
    if (e) { clearInterval(e.timer); e.master.gain.setTargetAtTime(0, e.ctx.currentTime, .06) }
    if (!track.current) {
      const audio = new Audio('/audio/bent-nass.m4a')
      audio.loop = true
      audio.preload = 'metadata'
      track.current = audio
    }
    const audio = track.current
    audio.volume = volume; audio.muted = muted
    try {
      await audio.play()
      if (current !== attempt.current) return false
      setAvailable(true); setPlaying(true)
      return true
    } catch (error) {
      if (current === attempt.current) {
        setAvailable(error instanceof DOMException && error.name === 'NotAllowedError')
        setPlaying(false)
      }
      return false
    }
  }, [volume, muted])

  const play = useCallback(async () => {
    if (mode === 'soundtrack' && !soundtrackAllowed) return false
    if (mode === 'soundtrack') return startSoundtrack()
    const current = ++attempt.current
    try {
        track.current?.pause()
        const e = engine()
        await e.ctx.resume()
        if (current !== attempt.current) return false
        clearInterval(e.timer)
        e.master.gain.setTargetAtTime(muted ? 0 : volume, e.ctx.currentTime, .06)
        e.next = e.ctx.currentTime + .05
        const tick = () => {
          while (e.next < e.ctx.currentTime + .18) {
            const beat = e.step % 8, chord = chords[Math.floor(e.step / 8) % chords.length]
            if (beat === 0) {
              note(e, chord[0], e.next, .12, 2.7)
              if (mode === 'cinema') chord.slice(1).forEach(n => note(e, n, e.next, .025, 3, true))
            }
            note(e, chord[[0,1,2,3,1,2,3,2][beat]] + 12, e.next, .045, 1.8)
            const m = melody[e.step % melody.length]
            if (m) note(e, m, e.next + .015, .06, 2.1)
            e.step++; e.next += mode === 'celebration' ? .32 : mode === 'cinema' ? .52 : .43
          }
        }
        tick(); e.timer = window.setInterval(tick, 70)
      setAvailable(true); setPlaying(true)
      return true
    } catch (error) {
      if (current === attempt.current) {
        setAvailable(error instanceof DOMException && error.name === 'NotAllowedError')
        setPlaying(false)
      }
      return false
    }
  }, [mode, muted, volume, engine, note, soundtrackAllowed, startSoundtrack])

  useEffect(() => {
    if (track.current) { track.current.volume = volume; track.current.muted = muted }
    const e = ref.current
    if (e) e.master.gain.setTargetAtTime(playing && !muted ? volume : 0, e.ctx.currentTime, .06)
  }, [playing, muted, volume])

  const changeMode = (m: MusicMode) => { pause(); setAvailable(true); setMode(m) }
  const sound = useCallback((type: SoundEffect) => {
    if (!playing || muted) return
    try {
      const e = engine()
      void e.ctx.resume().catch(() => {})
      e.master.gain.setTargetAtTime(volume, e.ctx.currentTime, .06)
      const notes = type === 'firework' ? [72,76,79,84,88] : type === 'gift' ? [60,67,72] : type === 'rose' ? [67,71,76] : [79,84]
      notes.forEach((n, i) => note(e, n, e.ctx.currentTime + .03 + i * .07, .025, 1.2))
    } catch { /* Sound effects are optional. */ }
  }, [playing, muted, volume, engine, note])

  useEffect(() => () => {
    attempt.current++
    track.current?.pause()
    const e = ref.current
    if (e) { clearInterval(e.timer); void e.ctx.close() }
  }, [])
  return { playing, muted, volume, mode, available, play, startSoundtrack, pause, setMuted, setVolume, changeMode, sound }
}
