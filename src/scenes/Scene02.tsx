import type { SceneProps } from './types'
import { Kicker, Action } from '../components/SceneUI'
import { CinematicTitle, CinematicParagraph } from '../components/CinematicText'
import { useCountdown } from '../hooks/useCountdown'
import { preview } from '../hooks/useSceneManager'
import { useEffect } from 'react'

function Countdown({m,next}: {m:SceneProps['m'];next:()=>void}){
  const r=useCountdown()
  useEffect(()=>{if(!r.done||preview)return;next();const t=window.setInterval(next,250);return()=>clearInterval(t)},[r.done,next])
  return <div className="countdown-scene centered-scene">
    <Kicker>THE COUNTDOWN OF MAGIC</Kicker><CinematicTitle variant="light">Le temps des surprises</CinematicTitle>
    <div className="glass-countdown" aria-label="Compte à rebours">
      {([['Jours',r.days],['Heures',r.hours],['Minutes',r.minutes],['Secondes',r.seconds]] as const).map(([label,n],i)=>
        <div className="glass-unit" key={label}><div className="glass-cube"><span key={n} className="cube-number">{String(n).padStart(2,'0')}</span><i key={'spark'+n} className="cube-spark"/></div><span>{label}</span><b aria-hidden="true">{i<3?'·':''}</b></div>)}
    </div>
    {r.done?<CinematicParagraph>La nouvelle année a commencé.</CinematicParagraph>:m.countdown.map((l,i)=><CinematicParagraph key={l} delay={i*.12}>{l}</CinematicParagraph>)}
    <Action onClick={next} effect="portal">{preview?'Simuler minuit':'Découvrir la célébration'}</Action>
  </div>
}

export default function Scene02(props:SceneProps){return <Countdown m={props.m} next={props.next}/>}

