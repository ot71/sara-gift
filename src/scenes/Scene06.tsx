import type { SceneProps } from './types'
import { Kicker } from '../components/SceneUI'
import { CinematicTitle, CinematicParagraph } from '../components/CinematicText'
import { MagicArt } from '../components/MagicArt'
import { useMagic } from '../components/MagicContext'
import { saraConfig } from '../config/saraConfig'
import { Sparkles } from 'lucide-react'
import { useState } from 'react'

function Flower({audio}: {audio:SceneProps['audio']}){
  const [opened,setOpened]=useState<number[]>([]),[selected,setSelected]=useState<number|null>(null),{burst}=useMagic()
  const open=(i:number)=>{const next=opened.includes(i)?opened:[...opened,i];setOpened(next);setSelected(i);audio.sound('rose')
    burst({type:'petals',intensity:next.length===8&&opened.length!==8?'high':'low'})
    if(next.length===8&&opened.length!==8)window.setTimeout(()=>burst({type:'petals',intensity:'high',duration:3000}),250)
  }
  return <div className="split-scene flower-scene"><div className="split-copy"><Kicker>THE FLOWER OF COMPLIMENTS</Kicker><CinematicTitle variant="mask">Une fleur de douceur</CinematicTitle>
    <CinematicParagraph>Ouvre les huit pétales pour découvrir les mots qu’ils gardent.</CinematicParagraph>
    <div className="petal-progress" aria-label={opened.length+' pétales ouverts'}>{opened.length} / 8 pétales ouverts</div>
    <div className="compliment-card" aria-live="polite">{selected===null?'Choisis un pétale lumineux.':saraConfig.compliments[selected].text}</div>
    {opened.length===8&&<p className="completion-note">Tous les pétales ont fleuri ✨</p>}
    </div><div className="flower-interaction"><MagicArt kind="rose" opened={opened}/>
      {saraConfig.compliments.map((c,i)=><button key={c.title} className={'petal-target '+(opened.includes(i)?'opened':'')} style={{left:(50+Math.cos(i*Math.PI/4-Math.PI/2)*43)+'%',top:(50+Math.sin(i*Math.PI/4-Math.PI/2)*43)+'%'} as React.CSSProperties} aria-label={'Ouvrir le pétale '+(i+1)+' · '+c.title} aria-pressed={opened.includes(i)} onClick={()=>open(i)}><Sparkles size={16}/><span>{i+1}</span></button>)}
    </div></div>
}

export default function Scene06(props:SceneProps){return <Flower audio={props.audio}/>}
