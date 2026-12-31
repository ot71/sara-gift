import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, Music2, Pause, Play, RotateCcw, SlidersHorizontal, Sparkles, Volume2, VolumeX, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Atmosphere, StarMark } from './components/Atmosphere'
import { MagicProvider, useMagic, HiddenStar } from './components/MagicContext'
import { SceneContent } from './components/SceneContent'
import { useSceneManager, preview } from './hooks/useSceneManager'
import { useAudio, type MusicMode } from './hooks/useAudio'
import { scenes } from './data/scenes'
import { saraConfig } from './config/saraConfig'
import { useReducedMotion } from './hooks/useReducedMotion'
import './styles.css'
type Messages=typeof saraConfig.messages
function validMessages(value:unknown):value is Messages{
  if(!value||typeof value!=='object')return false
  const o=value as Record<string,unknown>
  return Object.entries(saraConfig.messages).every(([k,v])=>Array.isArray(v)?Array.isArray(o[k])&&(o[k] as unknown[]).length>=v.length&&(o[k] as unknown[]).every(x=>typeof x==='string'):typeof o[k]==='string')
}
function loadMessages():Messages{if(preview)try{const m:unknown=JSON.parse(localStorage.getItem('sara-wow-preview')||'null');if(m&&typeof m==='object'&&!Array.isArray(m)){const merged={...saraConfig.messages,...m};if(!("finalSignature" in m)){merged.credits=saraConfig.messages.credits;merged.final=saraConfig.messages.final;merged.finalClosing=saraConfig.messages.finalClosing;merged.finalSignature=saraConfig.messages.finalSignature}if(validMessages(merged))return merged}}catch{/* defaults */}return saraConfig.messages}
function SoundControl({audio,film}: {audio:ReturnType<typeof useAudio>;film:boolean}){
  const [open,setOpen]=useState(false),ref=useRef<HTMLDivElement>(null)
  useEffect(()=>{if(!open)return;const close=(e:PointerEvent)=>{if(!ref.current?.contains(e.target as Node))setOpen(false)}
    const key=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};document.addEventListener('pointerdown',close);document.addEventListener('keydown',key)
    return()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('keydown',key)}},[open])
  return <div className="sound-control" ref={ref}><button className="header-button" aria-label="Réglages du son" aria-expanded={open} onClick={()=>setOpen(!open)}>{audio.playing&&!audio.muted?<Volume2 size={18}/>:<VolumeX size={18}/>}<span>Musique</span></button>
    {open&&<div className="sound-popover"><div className="eyebrow"><Music2 size={15}/> AMBIANCE</div><label>Style musical<select value={audio.mode} onChange={e=>audio.changeMode(e.target.value as MusicMode)}><option value="soundtrack" hidden disabled></option><option value="piano">Piano romantique</option><option value="cinema">Cinématique</option><option value="celebration">Célébration</option></select></label>
      <div className="sound-row"><button className="small-pill" disabled={!audio.available||(audio.mode==='soundtrack'&&!film)} onClick={()=>audio.playing?audio.pause():void audio.play()}>{audio.playing?<Pause size={15}/>:<Play size={15}/>} {audio.playing?'Pause':'Écouter'}</button>
      <button className="round-button" aria-label={audio.muted?'Rétablir le son':'Couper le son'} onClick={()=>audio.setMuted(!audio.muted)}>{audio.muted?<VolumeX size={16}/>:<Volume2 size={16}/>}</button></div>
      <label>Volume<input type="range" min="0" max="1" step=".01" value={audio.volume} onChange={e=>audio.setVolume(+e.target.value)}/></label>
      {!audio.available&&<p>Le son est indisponible sur ce navigateur.</p>}</div>}
  </div>
}
function PreviewTools({index,go,replay,m,setM}: {index:number;go:(n:number)=>void;replay:()=>void;m:Messages;setM:(m:Messages)=>void}){
  const [editing,setEditing]=useState(false),[draft,setDraft]=useState(''),[status,setStatus]=useState('')
  const {burst}=useMagic(),mobile=useRef<HTMLDialogElement>(null)
  const [effect,setEffect]=useState<'firework'|'petals'|'portal'|'stars'|'hearts'|'champagne'>('firework')
  const save=()=>{try{const p:unknown=JSON.parse(draft);if(!validMessages(p))throw Error();setM(p);localStorage.setItem('sara-wow-preview',JSON.stringify(p));setEditing(false);setStatus('Textes enregistrés dans cet aperçu.')}catch{setStatus('JSON invalide ou champs manquants.')}}
  return <details className="preview-tools"><summary><SlidersHorizontal size={15}/> Aperçu</summary><div className="preview-panel">
    <label>Scène<select value={index} onChange={e=>go(+e.target.value)}>{scenes.map((s,i)=><option key={s.id} value={i}>{i+1} · {s.label}</option>)}</select></label>
    <label>Effet<select value={effect} onChange={e=>setEffect(e.target.value as typeof effect)}>{['firework','petals','portal','stars','hearts','champagne'].map(t=><option key={t}>{t}</option>)}</select></label>
    <button className="small-pill" onClick={()=>burst({type:effect,intensity:'high'})}>Tester l’effet</button>
    <button className="small-pill" onClick={()=>mobile.current?.showModal()}>Voir en mobile</button>
    <dialog ref={mobile} className="mobile-preview-dialog"><button className="small-pill" onClick={()=>mobile.current?.close()}>Fermer</button><iframe title="Aperçu mobile" src={'/?preview=1&scene='+(index+1)}/></dialog>
    <button className="small-pill" onClick={replay}><RotateCcw size={15}/> Rejouer</button>
    <button className="small-pill" onClick={()=>{setDraft(JSON.stringify(m,null,2));setEditing(!editing)}}>Modifier les textes</button>
    {editing&&<><textarea aria-label="Textes JSON" value={draft} onChange={e=>setDraft(e.target.value)} rows={9}/><button className="small-pill" onClick={save}><Check size={15}/> Enregistrer</button></>}
    <button className="text-action" onClick={()=>{setM(saraConfig.messages);localStorage.removeItem('sara-wow-preview');setEditing(false);setStatus('Textes restaurés.')}}>Restaurer les textes</button>
    {status&&<p role="status">{status}</p>}
  </div></details>
}
function Experience(){
  const onFilmEnter=useRef(()=>{}),startedOnNavigation=useRef(false),fullscreenOwned=useRef(false),filmActive=useRef(false)
  const manager=useSceneManager(onFilmEnter),{index,go}=manager,scene=scenes[index],film=scene.id==='final',audio=useAudio(saraConfig.music.volume,film),{surprise}=useMagic()
  const [m,setM]=useState(loadMessages),audioRef=useRef(audio),dialog=useRef<HTMLDialogElement>(null),reduced=useReducedMotion()
  useEffect(()=>{document.title=scene.label+' — Sara 2027'},[scene.label])
  useEffect(()=>{const handler=(e:KeyboardEvent)=>{
    const t=e.target as HTMLElement;if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||dialog.current?.open||['INPUT','TEXTAREA','SELECT','BUTTON','A'].includes(t.tagName)||t.isContentEditable)return
    if(e.key==='ArrowRight'&&index<scenes.length-1)go(index+1)
    if(e.key==='ArrowLeft'&&index>0)go(index-1)
  };window.addEventListener('keydown',handler);return()=>window.removeEventListener('keydown',handler)},[index,go])
  audioRef.current=audio
  const enterFullscreen=()=>{
    filmActive.current=true
    if(document.fullscreenElement||!document.documentElement.requestFullscreen||navigator.userActivation?.isActive===false)return
    void document.documentElement.requestFullscreen().then(()=>{
      fullscreenOwned.current=true
      if(!filmActive.current&&document.fullscreenElement){fullscreenOwned.current=false;void document.exitFullscreen().catch(()=>{})}
    }).catch(()=>{/* The film still fills the viewport. */})
  }
  onFilmEnter.current=()=>{startedOnNavigation.current=true;enterFullscreen();void audioRef.current.startSoundtrack()}
  useEffect(()=>{
    if(!film)return
    if(startedOnNavigation.current)startedOnNavigation.current=false
    else {enterFullscreen();void audioRef.current.startSoundtrack()}
    return()=>{filmActive.current=false;audioRef.current.pause();if(fullscreenOwned.current&&document.fullscreenElement){fullscreenOwned.current=false;void document.exitFullscreen().catch(()=>{})}}
  },[film])
  return <div className={'app-shell theme-'+scene.theme+' scene-'+(index+1)+(film?' is-film':'')}>
    <Atmosphere night={scene.theme==='night'}/>
    <header className="site-header"><button className="brand" aria-label="Retour au portail" onClick={manager.restart}><span className="brand-mark"><StarMark size={22}/></span><span>SARA</span><i/><small>2027</small></button>
      <div className="header-center">A NEW YEAR EXPERIENCE</div><div className="header-actions"><SoundControl audio={audio} film={film}/>
      <button className="header-button" aria-label="Chapitres" onClick={()=>dialog.current?.showModal()}><BookOpen size={18}/><span>Chapitres</span></button></div></header>
    <main className="experience-main" id="experience"><AnimatePresence mode="wait" initial={false}>
      <motion.section key={index+'-'+manager.revision} className="scene-body" initial={reduced?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced?0:.25}}>
        <SceneContent index={index} m={m} next={manager.next} restart={manager.restart} audio={audio}/>
        <HiddenStar id={index}/>
      </motion.section></AnimatePresence></main>
    <footer className="experience-footer"><div className="chapter-indicator"><strong>{String(index+1).padStart(2,'0')}</strong><span>/ {scenes.length}</span><i/><span className="chapter-label">{scene.label}</span></div>
      <div className="progress-track" aria-label="Progression">{scenes.map((s,i)=><button key={s.id} className={i<=index?'passed':''} aria-label={'Chapitre '+(i+1)+' · '+s.label} aria-current={i===index?'step':undefined} onClick={()=>go(i)}/>)}</div>
      <div className="footer-actions"><button className="surprise-trigger" onClick={surprise}><Sparkles size={16}/><span>Une autre petite surprise ?</span></button>
      {index>0&&<button className="round-button" aria-label="Chapitre précédent" onClick={()=>go(index-1)}><ArrowLeft size={16}/></button>}
      {index>0&&index<scenes.length-1&&<button className="next-button" onClick={manager.next}>Continuer <ArrowRight size={16}/></button>}</div></footer>
    <dialog ref={dialog} className="chapter-dialog" onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
      <div className="dialog-heading"><div><div className="eyebrow">LE PARCOURS</div><h2>Les chapitres</h2></div><button className="round-button" aria-label="Fermer les chapitres" onClick={()=>dialog.current?.close()}><X size={18}/></button></div>
      <div className="chapter-list">{scenes.map((s,i)=><button key={s.id} className={i===index?'current':''} onClick={()=>{dialog.current?.close();if(i!==index)go(i)}}><span>{String(i+1).padStart(2,'0')}</span>{s.label}<ChevronRight size={16}/></button>)}</div></dialog>
    {preview&&<PreviewTools index={index} go={go} replay={manager.replay} m={m} setM={setM}/>}
    <div ref={manager.veil} className="transition-veil" aria-hidden="true"><div className="tunnel-ring"/><StarMark size={52}/></div>
  </div>
}
export default function App(){return <MagicProvider><Experience/></MagicProvider>}
