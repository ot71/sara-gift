import { useMemo } from 'react'
export function StarMark({size=24}: {size?:number}){
  return <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" fill="currentColor"><path d="M20 1 C22 14 26 18 39 20 C26 22 22 26 20 39 C18 26 14 22 1 20 C14 18 18 14 20 1Z"/><circle cx="20" cy="20" r="1.8" fill="#fff8fc"/></svg>
}
export function Atmosphere({night=false}: {night?:boolean}){
  const dust=useMemo(()=>Array.from({length:125},(_,i)=>({x:(i*73.137+17)%1600,y:(i*i*19.71+31)%900,r:i%13===0?2.4:.6+(i%5)*.21})),[])
  return <div className={'atmosphere '+(night?'night-atmosphere':'')} aria-hidden="true">
    <div className="cloud cloud-one"/><div className="cloud cloud-two"/><div className="cloud cloud-three"/>
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="ambient-dust">
      {dust.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r={p.r} fill={i%3===0?'#e4ab73':'#ffffff'} opacity={.35+(i%5)*.13}/>)}
      {[[160,160],[1380,130],[1220,680],[350,690],[1040,200],[510,110]].map(([x,y],i)=><path key={i} transform={'translate('+x+' '+y+')'} d="M0 -9 Q1 -1 9 0 Q1 1 0 9 Q-1 1 -9 0 Q-1 -1 0 -9Z" fill={i%2?'#f0bd88':'#fff'} className="ambient-star"/>)}
    </svg>
    <div className="ambient-petals">{Array.from({length:13},(_,i)=><i key={i} style={{left:(i*19.7%100)+'%',animationDelay:(-i*1.9)+'s',animationDuration:(15+i%5*3)+'s'}}/>)}</div>
  </div>
}
