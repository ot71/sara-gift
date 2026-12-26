import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { useMagic } from './MagicContext'
import type { BurstType } from './ParticleBurst'
export function Action({children,onClick,effect='stars',high=false}: {children:ReactNode;onClick:()=>void;effect?:BurstType;high?:boolean}){
  const {burst}=useMagic()
  return <button className="pill-button" onClick={e=>{const r=e.currentTarget.getBoundingClientRect();burst({type:effect,intensity:high?'high':'low',origin:{x:r.x+r.width/2,y:r.y+r.height/2}});onClick()}}>
    <span>{children}</span><span className="pill-arrow"><ArrowRight size={17}/></span></button>
}
export function Kicker({children}: {children:ReactNode}){return <div className="eyebrow"><span className="eyebrow-rule"/>{children}</div>}
