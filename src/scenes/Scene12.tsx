import type { SceneProps } from './types'
import { Action, Kicker } from '../components/SceneUI'
import { FilmCredits } from '../components/FilmCredits'
import { useMagic } from '../components/MagicContext'
import { Music2, Sparkles } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
export default function Scene12({m,next,audio}:SceneProps){
  const [secret,setSecret]=useState(false),{burst}=useMagic()
  const {mode,play,pause}=audio
  const filmMusic=useCallback((playing:boolean)=>{if(mode==='soundtrack'){if(playing)void play();else pause()}},[mode,play,pause])
  useEffect(()=>{const t=window.setTimeout(()=>burst({type:'stars',intensity:'low',duration:1600}),450);return()=>clearTimeout(t)},[burst])
  return <div className="closing-scene">
    <Kicker>LE GRAND FINAL</Kicker>
    <FilmCredits messages={m} onPlaybackChange={filmMusic}/>
    <div className="closing-actions">
      {mode==='soundtrack'&&!audio.playing&&<button className="closing-star" onClick={()=>void play()}><Music2 size={18}/> Écouter Bent Nass</button>}
      <Action effect="stars" onClick={next}>DÉCOUVRIR LE DERNIER MESSAGE</Action>
      <button className="closing-star" aria-label="Ouvrir la dernière étoile" onClick={()=>{setSecret(v=>!v);burst({type:'firework',intensity:'high',duration:2600})}}><Sparkles size={20}/> Une dernière étoile</button>
    </div>
    {secret&&<p className="closing-secret" role="status">{m.secret}</p>}
  </div>
}
