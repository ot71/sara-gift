import type { SceneProps } from './types'
import { Kicker, Action } from '../components/SceneUI'
import { CinematicTitle, CinematicParagraph } from '../components/CinematicText'
import { MagicArt } from '../components/MagicArt'
import { useState } from 'react'

function Letter({m,audio}: {m:SceneProps['m'];audio:SceneProps['audio']}){
  const [open,setOpen]=useState(false)
  return <div className={'split-scene letter-scene '+(open?'letter-open':'')}><div className="split-copy"><Kicker>THE SECRET LETTER</Kicker><CinematicTitle variant="mask">Une lettre pour Sara</CinematicTitle>
    {open?<div className="letter-paper">{m.letter.split('\n\n').map((p,i)=><CinematicParagraph key={i} delay={Math.min(i,7)*.1}>{p}</CinematicParagraph>)}</div>:
    <><CinematicParagraph>Quelques lumières, quelques photos, quelques mots…</CinematicParagraph><Action effect="stars" onClick={()=>{setOpen(true);audio.sound('gift')}}>Ouvrir la lettre</Action></>}
    </div><MagicArt kind="letter" open={open}/></div>
}

export default function Scene11(props:SceneProps){return <Letter m={props.m} audio={props.audio}/>}
