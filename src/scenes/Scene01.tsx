import { WelcomeReveal } from '../components/WelcomeReveal'
import { saraConfig } from '../config/saraConfig'
import type { SceneProps } from './types'
import { Kicker, Action } from '../components/SceneUI'
import { CinematicTitle, CinematicParagraph } from '../components/CinematicText'
import { MagicArt } from '../components/MagicArt'

function Portal({m,next}: {m:SceneProps['m'];next:()=>void}){
  return <div className="portal-scene">
    <Kicker>UNE SURPRISE POUR TOI</Kicker>
    <div className="portal-visual"><MagicArt kind="portal"/><WelcomeReveal/><div className="portal-annotation annotation-left"><span/>PORTAIL<br/>DE LUMIÈRE</div><div className="portal-annotation annotation-right">ÉDITION<br/>{saraConfig.year}<span/></div></div>
    <CinematicTitle variant="letters" duration={.65} glow className="portal-title">{saraConfig.name.toUpperCase()}</CinematicTitle>
    <CinematicParagraph typing delay={.4}>{m.invitation}</CinematicParagraph>
    <Action effect="portal" high onClick={next}>Découvrir ma surprise ✨</Action>
    
  </div>
}

export default function Scene01(props:SceneProps){return <Portal m={props.m} next={props.next}/>}

