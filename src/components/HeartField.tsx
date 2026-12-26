import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'
type Dot={x:number;y:number;z:number;tx:number;ty:number;h:number;r:number}
export function HeartField({formed}: {formed:boolean}){
  const canvas=useRef<HTMLCanvasElement>(null), pointer=useRef({x:0,y:0}), target=useRef(0), redraw=useRef<()=>void>(()=>{})
  const reduced=useReducedMotion()
  useEffect(()=>{target.current=formed?1:0;if(reduced)redraw.current()},[formed,reduced])
  useEffect(()=>{
    const el=canvas.current;if(!el)return
    const ctx=el.getContext('2d');if(!ctx)return
    const count=innerWidth<640?1100:2600
    const sample=document.createElement('canvas');sample.width=500;sample.height=200
    const sc=sample.getContext('2d')!;sc.font='bold 120px Georgia';sc.textAlign='center';sc.textBaseline='middle';sc.fillText('SARA',250,100)
    const pixels=sc.getImageData(0,0,500,200).data,letters:{x:number;y:number}[]=[]
    for(let y=20;y<180;y+=3)for(let x=15;x<485;x+=3)if(pixels[(y*500+x)*4+3]>160)letters.push({x:(x-250)/180,y:(y-100)/180})
    const dots:Dot[]=Array.from({length:count},(_,i)=>{
      const a=i*2.399963,r=Math.sqrt((i+.5)/count),x=16*Math.pow(Math.sin(a),3),y=13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a)
      const l=letters[(i*37)%letters.length]
      return {x:x*r/17,y:-y*r/17,z:Math.sin(i*78.13)*Math.sqrt(1-r*r)*.24,tx:l.x,ty:l.y,h:i%5,r:1+(i%7)*.22}
    })
    let frame=0,mix=target.current
    const draw=()=>{
      const rect=el.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.5),w=rect.width,h=rect.height
      if(el.width!==Math.round(w*dpr)||el.height!==Math.round(h*dpr)){el.width=Math.round(w*dpr);el.height=Math.round(h*dpr)}
      ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h)
      mix=reduced?target.current:mix+(target.current-mix)*.035
      const t=performance.now()/1000,rx=pointer.current.y*.35,ry=pointer.current.x*.55+Math.sin(t*.6)*.08,scale=Math.min(w,h)*.43
      for(const p of dots){
        const x=p.x*(1-mix)+p.tx*mix,y=p.y*(1-mix)+p.ty*mix,z=p.z*(1-mix)
        const xx=x*Math.cos(ry)+z*Math.sin(ry),zz=-x*Math.sin(ry)+z*Math.cos(ry),yy=y*Math.cos(rx)-zz*Math.sin(rx)
        const px=w/2+xx*scale,py=h/2+yy*scale
        ctx.fillStyle=['#ff78b0','#f3bf6d','#fff9e8','#b894ed','#f59ac7'][p.h]
        ctx.globalAlpha=.62+Math.sin(t*2+p.h)*.25;ctx.beginPath();ctx.arc(px,py,p.r,0,Math.PI*2);ctx.fill()
      }
      ctx.globalAlpha=1
      if(!reduced)frame=requestAnimationFrame(draw)
    }
    redraw.current=draw;draw()
    const move=(e:PointerEvent)=>{const r=el.getBoundingClientRect();pointer.current={x:(e.clientX-r.left)/r.width*2-1,y:(e.clientY-r.top)/r.height*2-1}}
    const leave=()=>{pointer.current={x:0,y:0}}
    el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);window.addEventListener('resize',draw)
    return()=>{cancelAnimationFrame(frame);el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave);window.removeEventListener('resize',draw)}
  },[reduced])
  return <canvas ref={canvas} className="heart-field" role="img" aria-label={formed?'Le prénom Sara formé de lumière':'Un cœur composé de particules lumineuses'}/>
}
