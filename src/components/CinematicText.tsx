import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'
type TitleProps={children:string;variant?:'light'|'depth'|'mask'|'letters';color?:string;duration?:number;delay?:number;size?:string;shadow?:string;glow?:boolean;scroll?:boolean;className?:string}
export function CinematicTitle({children,variant='mask',color,duration=1,delay=0,size,shadow,glow=false,scroll=false,className=''}:TitleProps){
  const ref=useRef<HTMLHeadingElement>(null),[visible,setVisible]=useState(!scroll),reduced=useReducedMotion()
  useEffect(()=>{if(!scroll||reduced){setVisible(true);return}const el=ref.current;if(!el||!('IntersectionObserver' in window)){setVisible(true);return}
    const observer=new IntersectionObserver(([e])=>{if(e.isIntersecting){setVisible(true);observer.disconnect()}},{threshold:.12})
    observer.observe(el);return()=>observer.disconnect()
  },[scroll,reduced])
  const style={'--title-duration':duration+'s','--title-delay':delay+'s',color,fontSize:size,textShadow:shadow} as CSSProperties
  return <h1 ref={ref} className={'cinematic-title title-'+variant+(glow?' title-glow':'')+(visible?' title-visible':'')+' '+className} style={style} aria-label={children}>
    {variant==='letters'?Array.from(children).map((c,i)=><span key={i} aria-hidden="true" style={{'--letter':i} as CSSProperties}>{c===' '?'\u00a0':c}</span>):<span aria-hidden="true">{children}</span>}
  </h1>
}
export function CinematicParagraph({children,typing=false,delay=0}: {children:React.ReactNode;typing?:boolean;delay?:number}){
  return <p className={'cinematic-paragraph '+(typing?'typing-line':'')} style={{'--paragraph-delay':delay+'s'} as CSSProperties}>{children}</p>
}
