export type SaraPhoto = {
  id: string; src: string; width?: number; height?: number; title: string; description: string; compliment: string
  transition: 'floating'|'cinematic'|'spotlight'; effect: 'rose-particles'|'gold-stars'|'blue-glow'; color: 'pink'|'gold'|'blue'|'lavender'
}
const dimensions = [[1080,1596],[1080,813],[977,1280],[1080,1477],[1080,1408],[951,1600],[1080,1553],[1080,803],[974,1600],[1078,1438],[960,1600],[1080,1391],[1080,1512],[952,1600]] as const
const entries = [
  ['La lumière du large','Certains instants méritent d’être regardés une seconde fois.','Ton sourire a une douceur particulière.','gold'],
  ['Un sourire en mouvement','Un sourire qui sait rendre une journée plus belle.','Ton sourire possède cette petite magie.','pink'],
  ['Sous le soleil','Une beauté qui se remarque, et qui ne se résume pas à une image.','Ta présence apporte une belle lumière.','gold'],
  ['Reflets du soir','Certaines photos capturent un moment. D’autres capturent une lumière.','Ton élégance se remarque simplement.','lavender'],
  ['Au fil des paysages','Il y a des instants qu’on aimerait garder un peu plus longtemps.','Ton regard donne à chaque image son atmosphère.','blue'],
  ['Une pause en lumière','Il y a une douceur particulière dans les instants où l’on prend son temps.','Ta douceur rend les moments plus légers.','blue'],
  ['Au-dessus des toits','Certains regards invitent à regarder le monde autrement.','Ton regard laisse une impression lumineuse.','blue'],
  ['Le calme du large','Une image peut garder la lumière d’un instant longtemps après son passage.','Ta simplicité a quelque chose de précieux.','gold'],
  ['Les lumières de la nuit','Dans la lumière du soir, un sourire trouve sa propre place.','Ton sourire éclaire naturellement l’instant.','lavender'],
  ['Un instant en suspens','Certains moments sont beaux dans leur simplicité.','Ton élégance a une grâce singulière.','pink'],
  ['Les gestes du soleil','La beauté se glisse aussi dans les gestes les plus simples.','Ton authenticité est une belle qualité.','gold'],
  ['Face à l’horizon','Il y a des instants qui ressemblent à une respiration.','Ta présence rend les instants agréables.','blue'],
  ['La fête des lumières','Les lumières autour de soi deviennent plus douces quand on sourit.','Ton sourire donne de la joie à l’image.','pink'],
  ['Une élégance nocturne','Une belle présence donne à la nuit une lumière différente.','Ton élégance fait son chemin tout en douceur.','lavender']
] as const
export const saraPhotos: SaraPhoto[] = entries.map(([title,description,compliment,color],i)=>{
  const id='sara-'+String(i+1).padStart(2,'0')
  return {id,width:dimensions[i]?.[0],height:dimensions[i]?.[1],src:'/photos/'+id+'.webp',title,description,compliment,color,
    transition:(['cinematic','floating','spotlight'] as const)[i%3],
    effect:color==='pink'?'rose-particles':color==='blue'?'blue-glow':'gold-stars'}
})
