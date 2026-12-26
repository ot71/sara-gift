import type { SceneProps } from './types'
import { Kicker, Action } from '../components/SceneUI'
import { CinematicTitle, CinematicParagraph } from '../components/CinematicText'
import { MagicArt } from '../components/MagicArt'
import { useState } from 'react'

function Gift({m,audio}: {m:SceneProps['m'];audio:SceneProps['audio']}){
  const [open,setOpen]=useState(false)
  return <div className="split-scene gift-scene"><div className="split-copy"><Kicker>THE CHAMPAGNE GIFT</Kicker><CinematicTitle variant="light">Un cadeau pour toi</CinematicTitle>
    <CinematicParagraph>{open?m.gift:'J’ai gardé une dernière petite surprise pour toi.'}</CinematicParagraph>
    <Action effect="champagne" high onClick={()=>{setOpen(!open);audio.sound('gift')}}>{open?'Refermer le cadeau':'Ouvrir mon cadeau'}</Action></div>
    <MagicArt kind="gift" open={open}/></div>
}

export default function Scene10(props:SceneProps){return <Gift m={props.m} audio={props.audio}/>}
