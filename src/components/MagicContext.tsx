import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { Sparkles, X } from 'lucide-react'
import { ParticleBurst, type BurstOptions } from './ParticleBurst'
import { hiddenWishes } from '../data/wishes'
import { scenes } from '../data/scenes'
import { saraPhotos } from '../data/saraPhotos'
import { compliments } from '../data/compliments'
import { StarMark } from './Atmosphere'

type Magic={burst:(o:BurstOptions)=>void;findStar:(i:number,origin?:{x:number;y:number})=>void;found:number[];surprise:()=>void}
const Context=createContext<Magic|null>(null)
export function useMagic(){const c=useContext(Context);if(!c)throw Error('MagicProvider absent');return c}
export function MagicProvider({children}: {children:ReactNode}){
  const fire=useRef<(o:BurstOptions)=>void>(()=>{}), foundRef=useRef<number[]>([])
  const [found,setFound]=useState<number[]>([]),[notice,setNotice]=useState(''),[surprise,setSurprise]=useState<number|null>(null)
  const previous=useRef(-1),dialog=useRef<HTMLDialogElement>(null)
  const register=useCallback((fn:(o:BurstOptions)=>void)=>{fire.current=fn},[])
  const burst=useCallback((o:BurstOptions)=>fire.current(o),[])
  const findStar=useCallback((i:number,origin?:{x:number;y:number})=>{
    if(foundRef.current.includes(i)){setNotice(hiddenWishes[i]);return}
    foundRef.current=[...foundRef.current,i];setFound(foundRef.current)
    setNotice(foundRef.current.length===scenes.length?'Tu as découvert toutes les petites surprises.':hiddenWishes[i])
    burst({type:foundRef.current.length===scenes.length?'firework':'stars',intensity:foundRef.current.length===scenes.length?'high':'low',origin})
  },[burst])
  const random=useCallback(()=>{
    const total=saraPhotos.length*compliments.length
    let n=Math.floor(Math.random()*(total-1));if(n>=previous.current&&previous.current>=0)n++
    n%=total;if(n===previous.current)n=(n+1)%total
    previous.current=n;setSurprise(n);burst({type:'champagne',intensity:'high'})
  },[burst])
  useEffect(()=>{if(!notice)return;const t=window.setTimeout(()=>setNotice(''),4500);return()=>clearTimeout(t)},[notice])
  useEffect(()=>{if(surprise!==null&&!dialog.current?.open)dialog.current?.showModal()},[surprise])
  const photo=surprise===null?null:saraPhotos[Math.floor(surprise/compliments.length)]
  const compliment=surprise===null?null:compliments[surprise%compliments.length]
  return <Context.Provider value={{burst,findStar,found,surprise:random}}>
    {children}
    <ParticleBurst register={register}/>
    {notice&&<div className="magic-notice" role="status"><StarMark size={20}/><span>{notice}</span><button onClick={()=>setNotice('')} aria-label="Fermer"><X size={16}/></button></div>}
    <dialog ref={dialog} className="surprise-dialog" onClose={()=>setSurprise(null)} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
      {photo&&compliment&&<><button className="dialog-close" aria-label="Fermer la surprise" onClick={()=>dialog.current?.close()}><X size={20}/></button>
      <div className="surprise-image"><img src={photo.src} alt={photo.title}/></div><div className="surprise-copy">
        <div className="eyebrow"><Sparkles size={15}/> UNE PETITE SURPRISE</div><h2>{photo.title}</h2><p>{compliment.text}</p><p className="muted">{photo.description}</p>
        <button className="pill-button" onClick={random}>Une autre petite surprise <Sparkles size={16}/></button>
      </div></>}
    </dialog>
  </Context.Provider>
}
export function HiddenStar({id}: {id:number}){
  const {found,findStar}=useMagic()
  return <button className={'hidden-star hidden-star-'+id+' '+(found.includes(id)?'found':'')} aria-label={'Étoile cachée '+(id+1)} title="Une petite lumière"
    onClick={e=>findStar(id,{x:e.clientX||window.innerWidth/2,y:e.clientY||window.innerHeight/2})}><StarMark size={25}/></button>
}
