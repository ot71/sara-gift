import { useEffect, useState } from 'react'
import { BookHeart, Clapperboard, Flower2, Heart, Images, Play, X } from 'lucide-react'
import { saraPhotos } from '../data/saraPhotos'
import { PhotoCinema, PortraitShow, MemoryFilm } from './PhotoCinema'
type View='gallery'|'portrait'|'film'|'notebook'
const all=saraPhotos.map((_,i)=>i)
const collections=[
  {title:'Au fil des voyages',description:'Paysages et horizons',indices:[0,4,5,6,7,11]},
  {title:'Les lumières du soir',description:'Reflets et fêtes',indices:[3,8,12,13]},
  {title:'Les instants au soleil',description:'Douceur et plein air',indices:[2,9,10,1]}
]
const views:{id:View;label:string;icon:typeof Images}[]=[
  {id:'gallery',label:'Galerie',icon:Images},{id:'portrait',label:'Portrait',icon:Flower2},
  {id:'film',label:'Film',icon:Clapperboard},{id:'notebook',label:'Carnet',icon:BookHeart}
]
function readNotebook():{favorites:number[];note:string}{
  try{const data=JSON.parse(sessionStorage.getItem('sara-notebook')||'{}')
    return {favorites:Array.isArray(data.favorites)?[...new Set<number>(data.favorites.filter((i:unknown)=>typeof i==='number'&&Number.isInteger(i)&&i>=0&&i<saraPhotos.length))]:[],note:typeof data.note==='string'?data.note.slice(0,500):''}
  }catch{return {favorites:[],note:''}}
}
export function PhotoStudio(){
  const [view,setView]=useState<View>(()=>{const id=new URLSearchParams(location.search).get('scene');return id==='portrait'?'portrait':id==='film'?'film':'gallery'}),[index,setIndex]=useState(0)
  const [notebook,setNotebook]=useState(readNotebook),[film,setFilm]=useState({indices:all,start:0,revision:0})
  useEffect(()=>{try{sessionStorage.setItem('sara-notebook',JSON.stringify(notebook))}catch{/* storage may be unavailable */}},[notebook])
  const favorite=(i:number)=>setNotebook(n=>({...n,favorites:n.favorites.includes(i)?n.favorites.filter(x=>x!==i):[...n.favorites,i]}))
  const play=(indices:number[],start=indices[0])=>{const valid=indices.filter(i=>i>=0&&i<saraPhotos.length);if(!valid.length)return
    setFilm(f=>({indices:valid,start:valid.includes(start)?start:valid[0],revision:f.revision+1}));setView('film')}
  return <div className="photo-studio">
    <nav className="studio-nav" aria-label="Espace photographique">{views.map(({id,label,icon:Icon})=><button key={id} aria-pressed={view===id} onClick={()=>{if(id===view)return;if(id==='film')play(all,index);else setView(id)}}><Icon size={16}/>{label}</button>)}</nav>
    {view==='gallery'&&<PhotoCinema index={index} onSelect={setIndex}/>}
    {view==='portrait'&&<PortraitShow index={index} onSelect={setIndex}/>}
    {view==='film'&&<MemoryFilm key={film.revision} sequence={film.indices} start={film.start} onSelect={setIndex}/>}
    {(view==='gallery'||view==='portrait')&&<button className={'favorite-button '+(notebook.favorites.includes(index)?'is-favorite':'')} aria-pressed={notebook.favorites.includes(index)} onClick={()=>favorite(index)}><Heart size={17}/>{notebook.favorites.includes(index)?'Retirer du carnet':'Ajouter cette photo au carnet'}</button>}
    {view==='notebook'&&<div className="notebook-panel"><div className="notebook-heading"><div><div className="eyebrow">CARNET PERSONNEL</div><h3>Les images à garder</h3></div><span>{notebook.favorites.length} favorite{notebook.favorites.length>1?'s':''}</span></div>
    {notebook.favorites.length?<><div className="notebook-grid">{notebook.favorites.map(i=><div className="notebook-item" key={i}>
      <button className="notebook-photo" onClick={()=>{setIndex(i);setView('gallery')}}><img src={saraPhotos[i].src} alt=""/><span>{saraPhotos[i].title}</span></button>
      <button className="remove-favorite" aria-label={'Retirer '+saraPhotos[i].title} onClick={()=>favorite(i)}><X size={15}/></button></div>)}</div>
      <button className="pill-button" onClick={()=>play(notebook.favorites)}><Play size={16}/> Lire mes favoris</button></>:
      <p>Ajoute des photos depuis la galerie ou le portrait pour composer ton propre film.</p>}
    <label className="notebook-note">Un mot pour ce carnet<textarea value={notebook.note} maxLength={500} onChange={e=>setNotebook(n=>({...n,note:e.target.value}))} placeholder="Écrire un petit souvenir…"/></label>
    <p className="local-note">Les favoris et le mot restent dans cet onglet du navigateur.</p>
    <h3>Parcours thématiques</h3><div className="collection-grid">{collections.map(c=><button key={c.title} className="collection-card" onClick={()=>play(c.indices)}><span>{c.description}</span><strong>{c.title}</strong><span><Play size={13}/> Voir le film</span></button>)}</div></div>}
  </div>
}
