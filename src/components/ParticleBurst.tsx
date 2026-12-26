import { useCallback, useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'
export type BurstType='champagne'|'firework'|'petals'|'portal'|'stars'|'hearts'
export type BurstOptions={type:BurstType;intensity?:'low'|'high';color?:string[];duration?:number;origin?:{x:number;y:number}}
export const magicColors=['#ff8dbb','#f5d38b','#ffffff','#bde7ff','#dccbff','#ffc8a8','#b8f3ec']
type Particle={x:number;y:number;vx:number;vy:number;rotation:number;spin:number;size:number;color:string;shape:number;life:number;trail:boolean}
type Burst={at:number;duration:number;x:number;y:number;particles:Particle[];type:BurstType}
function star(ctx:CanvasRenderingContext2D,r:number){
  ctx.beginPath();ctx.moveTo(0,-r);ctx.quadraticCurveTo(r*.16,-r*.14,r,0);ctx.quadraticCurveTo(r*.16,r*.14,0,r)
  ctx.quadraticCurveTo(-r*.16,r*.14,-r,0);ctx.quadraticCurveTo(-r*.16,-r*.14,0,-r);ctx.closePath()
}
function shape(ctx:CanvasRenderingContext2D,p:Particle){
  const r=p.size
  if(p.shape===0){star(ctx,r);ctx.fill()}
  else if(p.shape===1){ctx.beginPath();ctx.moveTo(0,r);ctx.bezierCurveTo(-r*1.1,0,-r*.6,-r,0,-r*.35);ctx.bezierCurveTo(r*.6,-r,r*1.1,0,0,r);ctx.fill()}
  else if(p.shape===2){ctx.beginPath();ctx.ellipse(0,0,r*.55,r,Math.PI/5,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#ffffffaa';ctx.lineWidth=.6;ctx.stroke()}
  else if(p.shape===3){ctx.fillRect(-r*.35,-r,r*.7,r*2);ctx.fillStyle='#ffffff66';ctx.fillRect(-r*.35,-r*.6,r*.7,r*.25)}
  else {ctx.beginPath();ctx.moveTo(-r,-r*.7);ctx.bezierCurveTo(r*2,-r*2,-r*2,r*2,r,r*.7);ctx.lineWidth=Math.max(1,r*.32);ctx.strokeStyle=p.color;ctx.stroke()}
}
export function ParticleBurst({register}: {register:(fn:(options:BurstOptions)=>void)=>void}){
  const canvas=useRef<HTMLCanvasElement>(null), bursts=useRef<Burst[]>([]), frame=useRef(0), reduced=useReducedMotion()
  const draw=useCallback((time:number)=>{
    const el=canvas.current,ctx=el?.getContext('2d');if(!el||!ctx)return
    const w=window.innerWidth,h=window.innerHeight,dpr=Math.min(window.devicePixelRatio||1,1.5)
    if(el.width!==Math.round(w*dpr)||el.height!==Math.round(h*dpr)){el.width=Math.round(w*dpr);el.height=Math.round(h*dpr)}
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h)
    bursts.current=bursts.current.filter(b=>time-b.at<b.duration)
    for(const b of bursts.current){
      const age=Math.max(0,(time-b.at)/1000),progress=Math.min(1,(time-b.at)/b.duration)
      ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=(1-progress)*.65
      ctx.strokeStyle='#f5d38b';ctx.lineWidth=2*(1-progress)+.5;ctx.beginPath();ctx.arc(b.x,b.y,Math.max(1,progress*Math.min(w,h)*.47),0,Math.PI*2);ctx.stroke();ctx.restore()
      for(const p of b.particles){
        const t=age, x=b.x+p.x+p.vx*t, y=b.y+p.y+p.vy*t+((b.type==='petals'||b.type==='champagne')?64:24)*t*t
        const alpha=Math.max(0,1-progress/p.life);if(alpha<=0)continue
        ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle=p.color
        if(p.trail){ctx.strokeStyle=p.color;ctx.lineWidth=Math.max(.6,p.size*.28);ctx.beginPath();ctx.moveTo(x-p.vx*.055,y-p.vy*.055);ctx.lineTo(x,y);ctx.stroke()}
        ctx.translate(x,y);ctx.rotate(p.rotation+p.spin*t);shape(ctx,p);ctx.restore()
      }
    }
    if(bursts.current.length)frame.current=requestAnimationFrame(draw)
    else frame.current=0
  },[])
  const trigger=useCallback((o:BurstOptions)=>{
    const mobile=window.innerWidth<640, x=o.origin?.x??window.innerWidth/2,y=o.origin?.y??window.innerHeight*.43
    const colors=o.color?.length?o.color:magicColors
    const count=reduced?0:Math.round((o.intensity==='high'?650:150)*(mobile?.36:1))
    const particles:Particle[]=Array.from({length:count},(_,i)=>{
      const a=Math.random()*Math.PI*2,speed=(o.type==='petals'?60:100)+Math.random()*(o.type==='firework'?410:260)
      const shapes=o.type==='petals'?[2,2,2,0]:o.type==='hearts'?[1,1,0]:o.type==='firework'?[0,0,0,3]:[0,1,2,3,4]
      return {x:0,y:0,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed-(o.type==='champagne'?100:0),rotation:Math.random()*6.28,spin:(Math.random()-.5)*8,
        size:2+Math.random()*(o.type==='petals'?9:6),color:colors[i%colors.length],shape:shapes[Math.floor(Math.random()*shapes.length)],life:.55+Math.random()*.45,trail:o.type==='firework'||o.type==='stars'}
    })
    bursts.current.push({at:performance.now(),duration:reduced?350:o.duration??2200,x,y,particles,type:o.type})
    if(!frame.current)frame.current=requestAnimationFrame(draw)
  },[draw,reduced])
  useEffect(()=>{register(trigger)},[register,trigger])
  useEffect(()=>()=>cancelAnimationFrame(frame.current),[])
  return <canvas ref={canvas} className="particle-canvas" aria-hidden="true"/>
}
