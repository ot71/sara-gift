import type { SceneProps } from './types'
import { Kicker, Action } from '../components/SceneUI'
import { CinematicTitle, CinematicParagraph } from '../components/CinematicText'
import { useMagic } from '../components/MagicContext'
import { HeartField } from '../components/HeartField'
import { useState } from 'react'

function Heart({m}: {m:SceneProps['m']}){
  const [formed,setFormed]=useState(false),{burst}=useMagic()
  const toggle=()=>{setFormed(v=>!v);burst({type:'hearts',intensity:'high'})}
  return <div className="split-scene heart-scene"><div className="split-copy"><Kicker>THE HEART OF LIGHT</Kicker><CinematicTitle variant="depth">Un cœur de lumière</CinematicTitle>
    {m.heart.map((l,i)=><CinematicParagraph key={l} delay={i*.15}>{l}</CinematicParagraph>)}
    <Action effect="hearts" high onClick={toggle}>{formed?'Rassembler le cœur':'Faire éclore la lumière'}</Action>
    </div><div className="heart-visual"><button className="heart-trigger" aria-label={formed?'Rassembler le cœur':'Faire éclater le cœur'} onClick={toggle}><HeartField formed={formed}/></button><span className="art-hint">Bouge le curseur ou ton doigt</span></div></div>
}

export default function Scene09(props:SceneProps){return <Heart m={props.m}/>}
