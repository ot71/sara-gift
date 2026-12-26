import { useState } from 'react'
import type { SaraPhoto } from '../data/saraPhotos'
export function FittedPhoto({photo,decorative=false}: {photo:SaraPhoto;decorative?:boolean}){
  const [ratio,setRatio]=useState(photo.width&&photo.height?photo.width/photo.height:1)
  return <div className="fit-photo"><div className="fit-photo-frame" style={{'--photo-ratio':ratio} as React.CSSProperties}>
    <img src={photo.src} alt={decorative?'':photo.title} width={photo.width} height={photo.height}
      onLoad={e=>{const img=e.currentTarget;if(img.naturalHeight)setRatio(img.naturalWidth/img.naturalHeight)}} draggable={false}/>
  </div></div>
}
