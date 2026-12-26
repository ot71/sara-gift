import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { scenes } from '../data/scenes'
import { saraConfig } from '../config/saraConfig'
const params=new URLSearchParams(window.location.search)
export const preview=params.get('preview')==='1'
function initial() {
  if(!preview)return 0
  const id=params.get('scene'), found=scenes.findIndex(s=>s.id===id), n=Number(id)
  if(id==='gallery'||id==='portrait'||id==='film')return scenes.findIndex(s=>s.id==='final')
  return found>=0?found:n>=1&&n<=scenes.length?n-1:0
}
export function useSceneManager(onFilmEnter: { current: () => void }) {
  const [index,setIndex]=useState(initial),[revision,setRevision]=useState(0)
  const veil=useRef<HTMLDivElement>(null),busy=useRef(false),timeline=useRef<gsap.core.Timeline|null>(null)
  const go=useCallback((to:number,replay=false)=>{
    if(to<0||to>=scenes.length||busy.current)return
    const change=()=>{setIndex(to);if(replay)setRevision(r=>r+1);window.scrollTo({top:0,behavior:'instant'})}
    if(scenes[to].id==='final'){
      change()
      if(index!==to)onFilmEnter.current()
      return
    }
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!veil.current){change();return}
    busy.current=true
    const el=veil.current, duration=index===0&&to===1?saraConfig.animation.portalMs:saraConfig.animation.transitionMs
    timeline.current=gsap.timeline({onComplete:()=>{busy.current=false}})
      .set(el,{display:'grid',opacity:0})
      .to(el,{opacity:1,duration:duration/1000*.42,ease:'power2.inOut'})
      .call(change)
      .to(el,{opacity:0,duration:duration/1000*.58,ease:'power2.inOut'})
      .set(el,{display:'none'})
  },[index,onFilmEnter])
  useEffect(()=>()=>{timeline.current?.kill()},[])
  return {index,revision,go,next:()=>go(index+1),restart:()=>go(0,true),replay:()=>go(index,true),veil}
}

