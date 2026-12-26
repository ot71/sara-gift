import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, Pause, Play, Sparkles, X, ZoomIn, ZoomOut } from 'lucide-react'
import { saraPhotos, type SaraPhoto } from '../data/saraPhotos'
import { saraConfig } from '../config/saraConfig'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useMagic } from './MagicContext'
import { FittedPhoto } from './FittedPhoto'

export function PhotoViewer({photo,close}: {photo:SaraPhoto;close:()=>void}){
  const dialog=useRef<HTMLDialogElement>(null),[zoom,setZoom]=useState(false)
  useEffect(()=>{dialog.current?.showModal()},[])
  return <dialog ref={dialog} className="photo-viewer" onClose={close} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
    <div className="viewer-controls"><span>{photo.title}</span><button className="round-button" aria-label={zoom?'Réduire':'Agrandir'} onClick={()=>setZoom(!zoom)}>{zoom?<ZoomOut size={18}/>:<ZoomIn size={18}/>}</button>
    <button className="round-button" aria-label="Fermer la photo" onClick={()=>dialog.current?.close()}><X size={18}/></button></div>
    <div className={'viewer-image '+(zoom?'zoomed':'')}><div className="zoom-photo-stage"><FittedPhoto photo={photo}/></div></div>
  </dialog>
}
function PhotoCard({photo,className='',onClick}: {photo:SaraPhoto;className?:string;onClick:()=>void}){
  return <button className={'photo-card '+className} onClick={onClick} aria-label={'Voir '+photo.title}>
    <img src={photo.src} alt="" loading="lazy" draggable={false}/><span>{photo.title}</span></button>
}
function PhotoMosaic({photo}: {photo:SaraPhoto}){
  const [ratio,setRatio]=useState(photo.width&&photo.height?photo.width/photo.height:1)
  return <div className="mosaic-photo" role="img" aria-label={photo.title}>
    <img className="mosaic-measure" src={photo.src} alt="" onLoad={e=>setRatio(e.currentTarget.naturalWidth/e.currentTarget.naturalHeight)}/>
    <div className="mosaic-grid" style={{'--mosaic-ratio':ratio} as React.CSSProperties} aria-hidden="true">
    {Array.from({length:12},(_,i)=>{const x=i%4,y=Math.floor(i/4);return <i key={i} style={{
      backgroundImage:'url("'+photo.src+'")',backgroundPosition:(x*100/3)+'% '+(y*50)+'%',
      '--dx':((x-1.5)*70)+'px','--dy':((y-1)*65)+'px','--turn':((i%2?1:-1)*12)+'deg','--tile-delay':(i%4)*.055+'s'
    } as React.CSSProperties}/>})}</div></div>
}
type Mode='cinematic'|'floating'|'explosion'|'infinite'
const modes:{id:Mode;label:string}[]=[{id:'cinematic',label:'Cinéma'},{id:'floating',label:'Flottante'},{id:'explosion',label:'Explosion'},{id:'infinite',label:'En boucle'}]
export type PhotoSelection={index:number;onSelect:(i:number)=>void}
export function PhotoCinema({index,onSelect}:PhotoSelection){
  const [mode,setMode]=useState<Mode>('cinematic'),[playing,setPlaying]=useState(false),[viewer,setViewer]=useState(false)
  const [explode,setExplode]=useState(0),[assembled,setAssembled]=useState(false)
  const reduced=useReducedMotion(),{burst}=useMagic(),touch=useRef<number|null>(null),gallery=useRef<HTMLDivElement>(null)
  const photo=saraPhotos[index],move=(d:number)=>onSelect((index+d+saraPhotos.length)%saraPhotos.length)
  useEffect(()=>{
    if(!playing||viewer||reduced||mode!=='cinematic')return
    const t=window.setTimeout(()=>{if(!document.hidden){if(index===saraPhotos.length-1)setPlaying(false);else onSelect(index+1)}},saraConfig.animation.photoInterval)
    return()=>clearTimeout(t)
  },[playing,viewer,reduced,mode,index,onSelect])
  useEffect(()=>{if(mode!=='explosion')return;setAssembled(false);const t=window.setTimeout(()=>setAssembled(true),1500);return()=>clearTimeout(t)},[mode,explode])
  const changeMode=(m:Mode)=>{setMode(m);setPlaying(false);if(m==='explosion'){setExplode(v=>v+1);burst({type:'champagne',intensity:'high'})}}
  const choose=(i:number)=>{onSelect(i);setMode('cinematic');setPlaying(false)}
  const more=()=>{setMode('explosion');setPlaying(false);setExplode(v=>v+1);burst({type:photo.effect==='rose-particles'?'petals':photo.effect==='blue-glow'?'stars':'champagne',intensity:'high'})}
  const visible=Array.from({length:Math.min(5,saraPhotos.length)},(_,n)=>(index+n-2+saraPhotos.length)%saraPhotos.length)
  return <div className="photo-experience" style={{'--active-ratio':photo.width&&photo.height?photo.width/photo.height:1} as React.CSSProperties}>
    <div className="gallery-top"><div className="mode-tabs" aria-label="Mode de galerie">{modes.map(m=><button key={m.id} aria-pressed={mode===m.id} onClick={()=>changeMode(m.id)}>{m.label}</button>)}</div>
      <span className="photo-count">{String(index+1).padStart(2,'0')} / {String(saraPhotos.length).padStart(2,'0')}</span></div>
    <div ref={gallery} className={'gallery-display mode-'+mode} tabIndex={0} aria-label="Galerie de photographies"
      onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();setPlaying(false);move(e.key==='ArrowRight'?1:-1)}}}
      onTouchStart={e=>{touch.current=e.touches[0].clientX}} onTouchEnd={e=>{if(touch.current!==null){const d=e.changedTouches[0].clientX-touch.current;if(Math.abs(d)>45){setPlaying(false);move(d<0?1:-1)}touch.current=null}}}
      onPointerMove={e=>{if(!gallery.current||reduced)return;const r=gallery.current.getBoundingClientRect();gallery.current.style.setProperty('--pointer-x',((e.clientX-r.left)/r.width*2-1).toFixed(3));gallery.current.style.setProperty('--pointer-y',((e.clientY-r.top)/r.height*2-1).toFixed(3))}}
      onPointerLeave={()=>{gallery.current?.style.setProperty('--pointer-x','0');gallery.current?.style.setProperty('--pointer-y','0')}}>
      {mode==='cinematic'&&<><div className="central-photo" key={photo.id}><FittedPhoto photo={photo}/></div>
        <button className="expand-photo round-button" aria-label="Agrandir la photo" onClick={()=>setViewer(true)}><Expand size={18}/></button></>}
      {mode==='floating'&&<div className="floating-cards">{visible.map((i,n)=><PhotoCard key={i} photo={saraPhotos[i]} className={'float-card float-'+n} onClick={()=>choose(i)}/>)}</div>}
      {mode==='explosion'&&<div key={explode} className={'explosion-cards '+(assembled?'assembled':'')}>{visible.map((i,n)=><PhotoCard key={i} photo={saraPhotos[i]} className={'exploded-card exploded-'+n} onClick={()=>choose(i)}/>)}{assembled&&<PhotoMosaic photo={photo}/>}</div>}
      {mode==='infinite'&&<div className={'infinite-stage '+(!playing?'paused':'')}><div className="infinite-ring">{Array.from({length:Math.min(8,saraPhotos.length)},(_,n)=>{
        const i=(index+n)%saraPhotos.length;return <PhotoCard key={i} photo={saraPhotos[i]} className="ring-card" onClick={()=>choose(i)}/>})}</div></div>}
    </div>
    <div className="gallery-caption"><div><div className="eyebrow">IMAGE {String(index+1).padStart(2,'0')}</div><h3>{photo.title}</h3><p>{photo.description}</p></div>
      <div className="gallery-controls"><button className="round-button" aria-label="Photo précédente" onClick={()=>{setPlaying(false);move(-1)}}><ChevronLeft size={19}/></button>
      <button className="round-button" aria-label={playing?'Mettre le défilement en pause':'Lire le défilement'} onClick={()=>{if(mode==='floating'||mode==='explosion')setMode('cinematic');if(mode==='cinematic'&&index===saraPhotos.length-1&&!playing)onSelect(0);setPlaying(!playing)}}>{playing?<Pause size={17}/>:<Play size={17}/>}</button>
      <button className="round-button" aria-label="Photo suivante" onClick={()=>{setPlaying(false);move(1)}}><ChevronRight size={19}/></button></div></div>
    <div className="photo-strip" aria-label="Choisir une photo">{saraPhotos.map((p,i)=><button key={p.id} aria-label={'Afficher '+p.title} aria-pressed={i===index} onClick={()=>choose(i)}><img src={p.src} alt="" loading="lazy"/></button>)}</div>
    <button className="text-action" onClick={more}><Sparkles size={16}/> Encore plus de belles images</button>
    {viewer&&<PhotoViewer photo={photo} close={()=>setViewer(false)}/>}
  </div>
}
export function PortraitShow({index,onSelect}:PhotoSelection){
  const [bloom,setBloom]=useState(false),[viewer,setViewer]=useState(false)
  const {burst}=useMagic(),photo=saraPhotos[index]
  return <div className={'portrait-show '+(bloom?'portrait-bloom':'')} style={{'--active-ratio':photo.width&&photo.height?photo.width/photo.height:1} as React.CSSProperties}>
    <div className="portrait-stage"><div className="portrait-petals" aria-hidden="true">{Array.from({length:14},(_,i)=><i key={i} style={{'--i':i} as React.CSSProperties}/>)}</div>
    <button className="portrait-open" aria-label="Agrandir le portrait" onClick={()=>setViewer(true)}><FittedPhoto key={photo.id} photo={photo}/></button></div>
    <div className="portrait-caption"><span className="eyebrow">PORTRAIT {String(index+1).padStart(2,'0')}</span><h3>{photo.title}</h3><p>{photo.compliment}</p></div>
    <div className="portrait-actions"><button className="pill-button" onClick={()=>{setBloom(true);burst({type:'petals',intensity:'high'})}}><Sparkles size={17}/> Faire éclore le portrait</button>
    <button className="text-action" onClick={()=>{setBloom(false);onSelect((index+1)%saraPhotos.length)}}>Portrait suivant <ChevronRight size={16}/></button></div>
    {viewer&&<PhotoViewer photo={photo} close={()=>setViewer(false)}/>}
  </div>
}
export function MemoryFilm({sequence,start,onSelect}: {sequence:number[];start:number;onSelect:(i:number)=>void}){
  const reduced=useReducedMotion(),[position,setPosition]=useState(Math.max(0,sequence.indexOf(start))),[playing,setPlaying]=useState(!reduced),[viewer,setViewer]=useState(false)
  const photo=saraPhotos[sequence[position]],line=saraConfig.messages.film[Math.min(saraConfig.messages.film.length-1,Math.floor(position*saraConfig.messages.film.length/sequence.length))]
  useEffect(()=>{if(!playing||viewer||reduced)return;const t=window.setTimeout(()=>{if(document.hidden)return;if(position===sequence.length-1)setPlaying(false);else setPosition(p=>p+1)},5500);return()=>clearTimeout(t)},[playing,viewer,reduced,position,sequence])
  useEffect(()=>{onSelect(sequence[position])},[position,sequence,onSelect])
  return <div className="memory-film" style={{'--active-ratio':photo.width&&photo.height?photo.width/photo.height:1} as React.CSSProperties}><div className="cinema-screen"><FittedPhoto key={photo.id} photo={photo}/>
    <button className="expand-photo round-button" aria-label="Agrandir la photo du film" onClick={()=>setViewer(true)}><Expand size={18}/></button></div>
    <p className="film-line">{line}</p><div className="film-controls"><span className="photo-count">{String(position+1).padStart(2,'0')} / {sequence.length}</span>
    <div className="gallery-controls"><button className="round-button" aria-label="Image précédente" disabled={position===0} onClick={()=>{setPlaying(false);setPosition(p=>p-1)}}><ChevronLeft size={18}/></button>
    <button className="round-button" aria-label={playing?'Pause du film':'Lire le film'} onClick={()=>{if(!playing&&position===sequence.length-1)setPosition(0);setPlaying(!playing)}}>{playing?<Pause size={17}/>:<Play size={17}/>}</button>
    <button className="round-button" aria-label="Image suivante" disabled={position===sequence.length-1} onClick={()=>{setPlaying(false);setPosition(p=>p+1)}}><ChevronRight size={18}/></button></div>
    <button className="text-action" onClick={()=>{setPosition(0);setPlaying(!reduced)}}>Revoir ce petit film</button></div>
    {viewer&&<PhotoViewer photo={photo} close={()=>setViewer(false)}/>}</div>
}
