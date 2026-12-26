import type { SceneProps } from './types'
import { Kicker, Action } from '../components/SceneUI'
import { CinematicTitle, CinematicParagraph } from '../components/CinematicText'
import { MagicArt } from '../components/MagicArt'
import { useMagic } from '../components/MagicContext'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useEffect, useState } from 'react'

function Celebration({m,next,audio}: {m:SceneProps['m'];next:()=>void;audio:SceneProps['audio']}){
  const [count,setCount]=useState(3),[celebrated,setCelebrated]=useState(false),{burst}=useMagic(),reduced=useReducedMotion()
  useEffect(()=>{if(count<=0||celebrated)return;const t=window.setTimeout(()=>setCount(n=>n-1),700);return()=>clearTimeout(t)},[count,celebrated])
  const celebrate=()=>{setCount(0);setCelebrated(true);audio.sound('firework')
    burst({type:'firework',intensity:'high',duration:3000})
    if(!reduced){window.setTimeout(()=>burst({type:'champagne',intensity:'high',origin:{x:innerWidth*.25,y:innerHeight*.35}}),350)
      window.setTimeout(()=>burst({type:'petals',intensity:'high',origin:{x:innerWidth*.8,y:innerHeight*.3}}),700)}
  }
  return <div className={'celebration-scene centered-scene '+(celebrated?'celebrated':'')}>
    <Kicker>THE BIG WOW EXPLOSION</Kicker>
    <div className="celebration-orb"><MagicArt kind="sphere"/></div>
    {celebrated?<><CinematicTitle variant="depth" glow>Happy New Year, Sara!</CinematicTitle><CinematicParagraph>{m.celebration}</CinematicParagraph><Action onClick={next}>Continuer</Action></>:
      <><CinematicTitle variant="light">{count>0?'Sara, prépare-toi…':'À toi de célébrer'}</CinematicTitle>
      {count>0?<><div className="count-pop" key={count}>{count}</div><button className="text-action" onClick={()=>setCount(0)}>Passer le compte à rebours</button></>:
      <Action onClick={celebrate} effect="firework" high>LET’S CELEBRATE!</Action>}</>}
  </div>
}

export default function Scene03(props:SceneProps){return <Celebration m={props.m} next={props.next} audio={props.audio}/>}
