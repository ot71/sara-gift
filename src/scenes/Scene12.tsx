import type { SceneProps } from './types'
import { Action, Kicker } from '../components/SceneUI'
import { FilmCredits } from '../components/FilmCredits'
import { useMagic } from '../components/MagicContext'
import { Music2, Sparkles, Maximize2, Minimize2 } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
export default function Scene12({m,next,audio}:SceneProps){
  const [secret,setSecret]=useState(false),[expanded,setExpanded]=useState(false),filmRef=useRef<HTMLDivElement>(null),{burst}=useMagic()
  useEffect(()=>{
    const sync=()=>setExpanded(document.fullscreenElement===filmRef.current)
    const key=(e:KeyboardEvent)=>{if(e.key==='Escape'&&!document.fullscreenElement)setExpanded(false)}
    document.addEventListener('fullscreenchange',sync);document.addEventListener('keydown',key)
    return()=>{document.removeEventListener('fullscreenchange',sync);document.removeEventListener('keydown',key)}
  },[])
  const toggleScreen=async()=>{
    if(expanded){if(document.fullscreenElement)await document.exitFullscreen().catch(()=>{});setExpanded(false);return}
    const el=filmRef.current
    if(el?.requestFullscreen){try{await el.requestFullscreen();setExpanded(true);return}catch{/* Use the viewport fallback. */}}
    setExpanded(true)
  }
  const {mode,play,pause}=audio
  const filmMusic=useCallback((playing:boolean)=>{if(mode==='soundtrack'){if(playing)void play();else pause()}},[mode,play,pause])
  useEffect(()=>{const t=window.setTimeout(()=>burst({type:'stars',intensity:'low',duration:1600}),450);return()=>clearTimeout(t)},[burst])
  return <div ref={filmRef} className={'closing-scene'+(expanded?' film-expanded':'')}>
    <Kicker>LE GRAND FINAL</Kicker>
    <button className="film-fullscreen" onClick={()=>void toggleScreen()} aria-label={expanded?'Quitter le plein écran':'Afficher en plein écran'}>{expanded?<Minimize2 size={17}/>:<Maximize2 size={17}/>}<span>{expanded?'Quitter le plein écran':'Plein écran'}</span></button>
    <FilmCredits messages={m} onPlaybackChange={filmMusic}/>
    <div className="closing-actions">
      {mode==='soundtrack'&&!audio.playing&&<button className="closing-star" onClick={()=>void play()}><Music2 size={18}/> Écouter Bent Nass</button>}
      <Action effect="stars" onClick={next}>DÉCOUVRIR LE DERNIER MESSAGE</Action>
      <button className="closing-star" aria-label="Ouvrir la dernière étoile" onClick={()=>{setSecret(v=>!v);burst({type:'firework',intensity:'high',duration:2600})}}><Sparkles size={20}/> Une dernière étoile</button>
    </div>
    {secret&&<p className="closing-secret" role="status">{m.secret}</p>}
  </div>
}
