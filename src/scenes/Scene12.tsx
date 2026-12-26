import type { SceneProps } from './types'
import { Action, Kicker } from '../components/SceneUI'
import { FilmCredits } from '../components/FilmCredits'
import { useMagic } from '../components/MagicContext'
import { Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
export default function Scene12({m,next}:SceneProps){
  const [secret,setSecret]=useState(false),{burst}=useMagic()
  useEffect(()=>{const t=window.setTimeout(()=>burst({type:'stars',intensity:'low',duration:1600}),450);return()=>clearTimeout(t)},[burst])
  return <div className="closing-scene">
    <Kicker>LE GRAND FINAL</Kicker>
    <FilmCredits messages={m}/>
    <div className="closing-actions">
      <Action effect="stars" onClick={next}>DÉCOUVRIR L’INVITATION</Action>
      <button className="closing-star" aria-label="Ouvrir la dernière étoile" onClick={()=>{setSecret(v=>!v);burst({type:'firework',intensity:'high',duration:2600})}}><Sparkles size={20}/> Une dernière étoile</button>
    </div>
    {secret&&<p className="closing-secret" role="status">{m.secret}</p>}
  </div>
}
