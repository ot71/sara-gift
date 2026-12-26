import { lazy, Suspense } from 'react'
import type { SceneProps } from '../scenes/types'
import { StarMark } from './Atmosphere'
const scenes=[
  lazy(()=>import('../scenes/Scene01')),lazy(()=>import('../scenes/Scene02')),
  lazy(()=>import('../scenes/Scene03')),
  lazy(()=>import('../scenes/Scene06')),lazy(()=>import('../scenes/Scene08')),
  lazy(()=>import('../scenes/Scene09')),lazy(()=>import('../scenes/Scene10')),
  lazy(()=>import('../scenes/Scene11')),lazy(()=>import('../scenes/Scene12')),
  lazy(()=>import('../scenes/Scene13'))
]
export function SceneContent({index,...props}:SceneProps & {index:number}){
  const Scene=scenes[index]
  return Scene?<Suspense fallback={<div className="scene-loading" role="status"><StarMark size={30}/><span>La lumière arrive…</span></div>}><Scene {...props}/></Suspense>:null
}
