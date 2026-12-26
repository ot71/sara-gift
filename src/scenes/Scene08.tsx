import type { SceneProps } from './types'
import { Kicker } from '../components/SceneUI'
import { CinematicTitle, CinematicParagraph } from '../components/CinematicText'
import { useMagic } from '../components/MagicContext'
import { saraConfig } from '../config/saraConfig'
import { Sparkles } from 'lucide-react'
import { useState } from 'react'

function Wishes({audio}: {audio:SceneProps['audio']}){
  const [opened,setOpened]=useState<number[]>([]),[selected,setSelected]=useState<number|null>(null),{burst}=useMagic()
  const choose=(i:number,e:React.MouseEvent)=>{const next=opened.includes(i)?opened:[...opened,i];setOpened(next);setSelected(i);audio.sound('star')
    burst({type:'stars',origin:{x:e.clientX||innerWidth/2,y:e.clientY||innerHeight/2}})
    if(next.length===4&&opened.length===3)window.setTimeout(()=>burst({type:'firework',intensity:'high',duration:2800}),200)
  }
  return <div className="wishes-scene"><Kicker>THE SKY FULL OF WISHES</Kicker><CinematicTitle variant="light" glow>Le ciel des vœux</CinematicTitle>
    <CinematicParagraph>Chaque étoile garde un souhait. À toi de les découvrir.</CinematicParagraph>
    <div className="wish-sky">{saraConfig.wishes.map((w,i)=><button key={w} className={'wish-star '+(opened.includes(i)?'opened':'')} style={{'--x':(6+(i*37)%88)+'%','--y':(13+(i*29)%73)+'%','--i':i} as React.CSSProperties}
      aria-label={'Ouvrir le vœu '+(i+1)} onClick={e=>choose(i,e)}><Sparkles size={i%3===0?32:23}/></button>)}</div>
    <div className="wish-card" aria-live="polite">{selected===null?'Touche une étoile pour révéler son vœu.':saraConfig.wishes[selected]}</div>
    <span className="wish-count">{opened.length} / {saraConfig.wishes.length} étoiles ouvertes</span>
  </div>
}

export default function Scene08(props:SceneProps){return <Wishes audio={props.audio}/>}
