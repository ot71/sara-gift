import { Component, lazy, Suspense, useState, type ReactNode } from 'react'
const MagicWorld=lazy(()=>import('../three/MagicWorld'))
export type MagicObject='portal'|'sphere'|'rose'|'gift'|'letter'
let accelerated:boolean|undefined
function supports3D(){
  if(accelerated!==undefined)return accelerated
  const q=new URLSearchParams(location.search)
  if(import.meta.env.DEV&&q.get('preview')==='1'&&q.get('webgl')==='1')return accelerated=true
  try{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return accelerated=false
    const gl=document.createElement('canvas').getContext('webgl2');if(!gl)return accelerated=false
    const ext=gl.getExtension('WEBGL_debug_renderer_info')
    const name=ext?String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)):''
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return accelerated=!/swiftshader|llvmpipe|software|softpipe|basic render/i.test(name)
  }catch{return accelerated=false}
}
export function PortalIllustration(){
  const stars=Array.from({length:65},(_,i)=>{const a=i*2.39996,r=12+Math.sqrt(i)*15;return [260+Math.cos(a)*r,253+Math.sin(a)*r]})
  return <svg viewBox="0 0 520 520" className="portal-illustration" aria-hidden="true">
    <defs>
      <radialGradient id="p-halo"><stop stopColor="#fff" stopOpacity=".95"/><stop offset=".3" stopColor="#ffd1e3" stopOpacity=".65"/><stop offset=".7" stopColor="#e1caff" stopOpacity=".35"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></radialGradient>
      <radialGradient id="p-glass" cx=".28" cy=".22" r=".83"><stop stopColor="#fffefc"/><stop offset=".14" stopColor="#fff5ed"/><stop offset=".36" stopColor="#f7c1d9"/><stop offset=".62" stopColor="#c4b8f2"/><stop offset=".83" stopColor="#a9d9f8"/><stop offset=".95" stopColor="#f8d2b8"/><stop offset="1" stopColor="#fff8ef"/></radialGradient>
      <linearGradient id="p-rim" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".27" stopColor="#e7b271"/><stop offset=".5" stopColor="#fff8df"/><stop offset=".78" stopColor="#c6a0d9"/><stop offset="1" stopColor="#fff"/></linearGradient>
      <linearGradient id="p-ribbon" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".3" stopColor="#ff92b9"/><stop offset=".55" stopColor="#fff7d5"/><stop offset=".8" stopColor="#e3b976"/><stop offset="1" stopColor="#fff"/></linearGradient>
      <clipPath id="p-clip"><circle cx="260" cy="252" r="145"/></clipPath>
      <filter id="p-blur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="12"/></filter>
    </defs>
    <circle cx="260" cy="252" r="246" fill="url(#p-halo)"/>
    <ellipse cx="260" cy="439" rx="103" ry="13" fill="#bd88bb" opacity=".22" filter="url(#p-blur)"/>
    <g fill="none" transform="rotate(-22 260 252)">
      <ellipse cx="260" cy="252" rx="230" ry="74" stroke="#fff" strokeWidth="3" opacity=".8"/>
      <ellipse cx="260" cy="252" rx="237" ry="79" stroke="#cba172" strokeWidth=".8" opacity=".7"/>
    </g>
    <circle cx="260" cy="252" r="146" fill="url(#p-glass)" fillOpacity=".87" stroke="url(#p-rim)" strokeWidth="3"/>
    <g clipPath="url(#p-clip)">
      <g fill="none" stroke="url(#p-ribbon)" strokeLinecap="round">
        <path d="M107 296 C175 145 327 158 387 220 C438 276 342 341 241 315 C149 291 170 221 251 208 C317 197 366 226 344 255 C326 281 265 282 229 256 C199 234 242 216 282 228" strokeWidth="13" opacity=".65"/>
        <path d="M107 296 C175 145 327 158 387 220 C438 276 342 341 241 315 C149 291 170 221 251 208 C317 197 366 226 344 255 C326 281 265 282 229 256 C199 234 242 216 282 228" strokeWidth="2.2" opacity=".95"/>
        <path d="M105 312 C178 159 325 172 379 228 C418 270 330 328 246 305 C166 284 180 230 251 218" strokeWidth="1.2" opacity=".85"/>
        <path d="M136 347 Q238 282 396 298 M141 336 Q258 272 401 288" strokeWidth="1.2" opacity=".6"/>
      </g>
      {stars.map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i%8===0?2.4:1.1} fill={i%3?'#fff':'#f7d28a'} opacity=".85"/>)}
      <path d="M130 220 Q155 119 272 113" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity=".8"/>
      <path d="M142 207 Q164 142 228 127" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M329 381 Q386 351 402 290" fill="none" stroke="#fff" strokeWidth="4" opacity=".7"/>
    </g>
    <g transform="rotate(-22 260 252)" fill="none">
      <path d="M30 252 A230 74 0 0 0 490 252" stroke="url(#p-rim)" strokeWidth="4"/>
      <path d="M23 252 A237 79 0 0 0 497 252" stroke="#fff" strokeWidth="1.5"/>
      <circle cx="35" cy="266" r="5" fill="#fff" stroke="#e4b77b"/><circle cx="474" cy="272" r="4" fill="#f5d38b"/>
    </g>
    {[[118,133,12],[397,132,10],[411,350,13],[89,296,7],[301,72,6]].map(([x,y,r],i)=><path key={i} d={'M'+x+' '+(y-r)+' Q'+x+' '+y+' '+(x+r)+' '+y+' Q'+x+' '+y+' '+x+' '+(y+r)+' Q'+x+' '+y+' '+(x-r)+' '+y+' Q'+x+' '+y+' '+x+' '+(y-r)} fill={i%2?'#efbd77':'#fff'} stroke="#e6b884" strokeWidth=".6"/>)}
  </svg>
}
export function FlowerIllustration({opened}: {opened:number[]}){
  return <svg viewBox="0 0 440 440" className="flower-illustration" aria-hidden="true">
    <defs><linearGradient id="f-petal" x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#fff"/><stop offset=".2" stopColor="#ffe6ee"/><stop offset=".58" stopColor="#f99ec3"/><stop offset=".85" stopColor="#e879ab"/><stop offset="1" stopColor="#f7d0b0"/></linearGradient>
      <radialGradient id="f-glow"><stop stopColor="#fff8d9"/><stop offset="1" stopColor="#f4a7d0" stopOpacity="0"/></radialGradient></defs>
    <circle cx="220" cy="214" r="195" fill="url(#f-glow)"/>
    {[0,1,2].map(ring=><g key={ring} transform={'translate(220 215) rotate('+ring*22+')'}>
      {Array.from({length:8-ring},(_,i)=><g key={i} transform={'rotate('+i*360/(8-ring)+')'}>
        <g className={'flower-petal '+(opened.includes(i%8)?'petal-open':'')} style={{transformOrigin:'0px 0px'}}>
          <path d={'M0 0 C'+(-52+ring*8)+' '+(-32+ring*3)+' '+(-63+ring*9)+' '+(-130+ring*23)+' 0 '+(-177+ring*30)+' C'+(63-ring*9)+' '+(-130+ring*23)+' '+(52-ring*8)+' '+(-32+ring*3)+' 0 0Z'} fill="url(#f-petal)" stroke="#fff2e3" strokeWidth="1.7"/>
          <path d={'M0 -4 Q'+(-24+ring*4)+' '+(-90+ring*15)+' 0 '+(-167+ring*29)} fill="none" stroke="#fff" opacity=".65"/>
        </g>
      </g>)}
    </g>)}
    <circle cx="220" cy="215" r="18" fill="#f5d38b" stroke="#fff" strokeWidth="3"/>
    {Array.from({length:18},(_,i)=><circle key={i} cx={220+Math.cos(i*2.4)*Math.sqrt(i)*3} cy={215+Math.sin(i*2.4)*Math.sqrt(i)*3} r="2" fill="#fff7da"/>)}
  </svg>
}
function GiftIllustration({open}: {open:boolean}){
  return <svg viewBox="0 0 440 440" className="gift-illustration" aria-hidden="true">
    <defs><linearGradient id="gift-front" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffe4ec"/><stop offset=".5" stopColor="#f69fc3"/><stop offset="1" stopColor="#d97fa9"/></linearGradient>
      <linearGradient id="gift-side" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#eaa5c3"/><stop offset="1" stopColor="#b968a0"/></linearGradient>
      <linearGradient id="gift-gold" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff4ce"/><stop offset=".4" stopColor="#e1aa61"/><stop offset=".7" stopColor="#fff0c1"/><stop offset="1" stopColor="#cf9954"/></linearGradient>
      <radialGradient id="gift-light"><stop stopColor="#fff"/><stop offset=".4" stopColor="#ffe5a8" stopOpacity=".7"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></radialGradient></defs>
    <ellipse cx="220" cy="367" rx="125" ry="18" fill="#c884ad" opacity=".19"/>
    {open&&<circle cx="220" cy="190" r="150" fill="url(#gift-light)"/>}
    <path d="M95 201 L226 159 L347 200 L218 247Z" fill="#a96a92" stroke="#ffe6e7" strokeWidth="2"/>
    <path d="M95 201 L218 247 L218 354 L95 307Z" fill="url(#gift-front)" stroke="#ffd5e4" strokeWidth="2"/>
    <path d="M218 247 L347 200 L347 308 L218 354Z" fill="url(#gift-side)" stroke="#e7a9c8" strokeWidth="2"/>
    <path d="M142 218 L169 228 L169 335 L142 325Z M263 231 L291 221 L291 328 L263 338Z" fill="url(#gift-gold)"/>
    <g className={'gift-lid '+(open?'lid-open':'')}>
      <path d="M87 185 L223 141 L355 184 L218 232Z" fill="#ffd5e6" stroke="#fff2ef" strokeWidth="2"/>
      <path d="M87 185 L218 232 L218 251 L87 204Z" fill="url(#gift-front)"/>
      <path d="M218 232 L355 184 L355 204 L218 251Z" fill="url(#gift-side)"/>
      <path d="M141 168 L168 159 L297 205 L269 215Z M165 213 L139 204 L276 158 L302 167Z" fill="url(#gift-gold)"/>
      <g fill="none" stroke="url(#gift-gold)" strokeWidth="9" strokeLinecap="round">
        <path d="M220 169 C169 169 151 131 171 119 C193 108 213 143 220 169Z"/>
        <path d="M220 169 C265 170 292 134 274 120 C252 106 229 142 220 169Z"/>
      </g><ellipse cx="220" cy="169" rx="13" ry="9" fill="url(#gift-gold)"/>
    </g>
  </svg>
}
function LetterIllustration({open}: {open:boolean}){
  return <svg viewBox="0 0 440 440" className="letter-illustration" aria-hidden="true">
    <defs><linearGradient id="l-paper" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fffefb"/><stop offset=".5" stopColor="#ffe3ed"/><stop offset="1" stopColor="#f3a7c7"/></linearGradient>
    <linearGradient id="l-gold"><stop stopColor="#f4c279"/><stop offset=".5" stopColor="#fff2c8"/><stop offset="1" stopColor="#d59b55"/></linearGradient></defs>
    <ellipse cx="220" cy="344" rx="141" ry="19" fill="#d590b4" opacity=".2"/>
    <g transform="rotate(-7 220 215)">
      <path d="M76 161 L220 81 L364 161 L364 311 L76 311Z" fill="#efa9ca" stroke="#fff" strokeWidth="2"/>
      {open&&<rect x="101" y="91" width="238" height="176" rx="5" fill="#fffaf1" stroke="#e8be8a" strokeWidth="2"/>}
      <path d="M76 161 L220 258 L364 161 L364 311 L76 311Z" fill="url(#l-paper)" stroke="#fff" strokeWidth="2"/>
      <path d="M76 311 L198 220 Q220 207 243 220 L364 311" fill="none" stroke="#dc9bb7" strokeWidth="2"/>
      {!open&&<><path d="M76 161 L220 258 L364 161" fill="url(#l-paper)" stroke="#e4a8bc" strokeWidth="2"/><circle cx="220" cy="247" r="18" fill="url(#l-gold)"/></>}
    </g>
  </svg>
}
class ArtBoundary extends Component<{fallback:ReactNode;children:ReactNode},{failed:boolean}> {
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  render(){return this.state.failed?this.props.fallback:this.props.children}
}
export function MagicArt({kind,open=false,opened=[]}: {kind:MagicObject;open?:boolean;opened?:number[]}){
  const [gpu]=useState(supports3D)
  const fallback=kind==='portal'||kind==='sphere'?<PortalIllustration/>:kind==='rose'?<FlowerIllustration opened={opened}/>:kind==='gift'?<GiftIllustration open={open}/>:<LetterIllustration open={open}/>
  return <div className={'magic-art magic-art-'+kind+(open?' art-open':'')} aria-hidden="true">
    <div className="art-aura"/>
    {gpu?<ArtBoundary key={kind} fallback={fallback}><Suspense fallback={fallback}><MagicWorld kind={kind} open={open} opened={opened}/></Suspense></ArtBoundary>:fallback}
  </div>
}
