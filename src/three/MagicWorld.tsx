import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { MagicObject } from '../components/MagicArt'
import { useReducedMotion } from '../hooks/useReducedMotion'
function Orb(){
  const orbit=useRef<THREE.Group>(null)
  const pts=useMemo(()=>{
    const a=[];for(let i=0;i<850;i++){const r=Math.sqrt((i+.5)/850)*.87,t=i*2.39996+r*8;a.push(Math.cos(t)*r,(Math.sin(i*13.3)*.07),Math.sin(t)*r)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));return g
  },[])
  useFrame((_,d)=>{if(orbit.current)orbit.current.rotation.y+=d*.22})
  return <group>
    <mesh><sphereGeometry args={[1.05,64,40]}/><meshPhysicalMaterial color="#f7c8e5" metalness={.15} roughness={.09} transmission={.48} thickness={.4} transparent opacity={.82} clearcoat={1} iridescence={.45} side={THREE.DoubleSide}/></mesh>
    <group ref={orbit} rotation={[.5,0,.2]}><points geometry={pts}><pointsMaterial color="#fff0c7" size={.028} sizeAttenuation transparent opacity={.9}/></points>
      <mesh rotation={[Math.PI/2,0,0]}><torusGeometry args={[.72,.018,10,100]}/><meshStandardMaterial color="#ffb2d7" emissive="#d994bc" emissiveIntensity={.4}/></mesh></group>
    {[[.12,.9,1.43],[-.08,.86,1.52]].map(([x,y,r],i)=><mesh key={i} rotation={[x,y*.2,-.38]} scale={[1.35,.48,1]}><torusGeometry args={[r,.009,8,120]}/><meshStandardMaterial color="#f5d38b" emissive="#c99151" emissiveIntensity={.45}/></mesh>)}
  </group>
}
function Bloom({opened}: {opened:number[]}){
  const group=useRef<THREE.Group>(null)
  const petals=useRef<(THREE.Group|null)[]>([])
  useFrame((_,d)=>{if(group.current)group.current.rotation.z=Math.sin(performance.now()/5000)*.08
    petals.current.forEach((p,i)=>{if(!p)return;const v=opened.includes(i)?1:.28;p.scale.x=THREE.MathUtils.damp(p.scale.x,v,3,d);p.scale.y=THREE.MathUtils.damp(p.scale.y,v,3,d)})})
  return <group ref={group} rotation={[.25,-.12,0]}>
    {[0,1,2].map(r=>Array.from({length:8},(_,i)=><group key={r+'-'+i} rotation={[0,0,i*Math.PI/4+r*.28]}>
      <group ref={el=>{if(r===0)petals.current[i]=el}}>
        <mesh position={[0,.38-r*.075,-r*.13]} rotation={[.26,0,0]} scale={[.19-r*.025,.48-r*.065,.11]}>
          <sphereGeometry args={[1,24,16]}/><meshPhysicalMaterial color={r===0?'#f5a7cc':r===1?'#ffcee2':'#ffe5ec'} metalness={.18} roughness={.2} clearcoat={1} transparent opacity={.91}/>
        </mesh>
      </group></group>))}
    <mesh><sphereGeometry args={[.15,24,16]}/><meshStandardMaterial color="#f5d38b" emissive="#c28637" emissiveIntensity={.35}/></mesh>
  </group>
}
function Bow(){
  const curve=(points:[number,number,number][])=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),32,.045,8,false)
  const geos=useMemo(()=>[
    curve([[0,0,0],[-.38,.3,0],[-.45,.47,0],[-.16,.34,0],[0,0,0]]),
    curve([[0,0,0],[.38,.3,0],[.45,.47,0],[.16,.34,0],[0,0,0]])
  ],[])
  return <group>{geos.map((g,i)=><mesh key={i} geometry={g}><meshStandardMaterial color="#f5d38b" metalness={.6} roughness={.22}/></mesh>)}
    <mesh><sphereGeometry args={[.11,20,12]}/><meshStandardMaterial color="#ffe4a0" metalness={.55}/></mesh></group>
}
function Gift({open}: {open:boolean}){
  const lid=useRef<THREE.Group>(null)
  useFrame((_,d)=>{if(lid.current){lid.current.position.y=THREE.MathUtils.damp(lid.current.position.y,open?1.72:.77,3,d);lid.current.rotation.z=THREE.MathUtils.damp(lid.current.rotation.z,open?-.25:0,3,d)}})
  const gold=<meshStandardMaterial color="#f5d38b" metalness={.6} roughness={.23}/>
  return <group rotation={[.27,-.55,-.08]}>
    <mesh><boxGeometry args={[1.55,1.35,1.55]}/><meshPhysicalMaterial color="#f6a9ca" roughness={.29} clearcoat={.8}/></mesh>
    <mesh><boxGeometry args={[.25,1.37,1.57]}/>{gold}</mesh><mesh><boxGeometry args={[1.57,1.37,.25]}/>{gold}</mesh>
    <group ref={lid} position={[0,.77,0]}>
      <mesh><boxGeometry args={[1.72,.25,1.72]}/><meshPhysicalMaterial color="#ffc6df" roughness={.23} clearcoat={1}/></mesh>
      <mesh><boxGeometry args={[.26,.27,1.74]}/>{gold}</mesh><mesh><boxGeometry args={[1.74,.27,.26]}/>{gold}</mesh>
      <group position={[0,.22,0]}><Bow/></group>
    </group>
  </group>
}
function Letter({open}: {open:boolean}){
  const flap=useRef<THREE.Group>(null)
  useFrame((_,d)=>{if(flap.current)flap.current.rotation.x=THREE.MathUtils.damp(flap.current.rotation.x,open?-2.3:0,3,d)})
  return <group rotation={[.08,-.18,-.12]}>
    <mesh><boxGeometry args={[2.15,1.36,.09]}/><meshPhysicalMaterial color="#f6bad3" roughness={.3} clearcoat={.65}/></mesh>
    <group ref={flap} position={[0,.68,.06]}><mesh><bufferGeometry><float32BufferAttribute attach="attributes-position" args={[new Float32Array([-1.075,0,0,1.075,0,0,0,-.76,0]),3]}/></bufferGeometry><meshStandardMaterial color="#ffe0e8" side={THREE.DoubleSide}/></mesh></group>
    <mesh position={[0,-.07,.09]}><cylinderGeometry args={[.14,.14,.04,32]}/><meshStandardMaterial color="#f5d38b" metalness={.5}/></mesh>
  </group>
}
function Objects({kind,open,opened}: {kind:MagicObject;open:boolean;opened:number[]}){
  const ref=useRef<THREE.Group>(null)
  useFrame((state,d)=>{if(!ref.current)return
    ref.current.rotation.y=THREE.MathUtils.damp(ref.current.rotation.y,Math.sin(state.clock.elapsedTime*.4)*.1+state.pointer.x*.12,2,d)
    ref.current.position.y=Math.sin(state.clock.elapsedTime*.8)*.035
  })
  return <group ref={ref}>{kind==='portal'||kind==='sphere'?<Orb/>:kind==='rose'?<Bloom opened={opened}/>:kind==='gift'?<Gift open={open}/>:<Letter open={open}/>}</group>
}
export default function MagicWorld({kind,open,opened}: {kind:MagicObject;open:boolean;opened:number[]}){
  const reduced=useReducedMotion(), test=import.meta.env.DEV&&new URLSearchParams(location.search).get('webgl')==='1'
  return <Canvas dpr={test?.65:[1,Math.min(devicePixelRatio,innerWidth<640?1.15:1.5)]} frameloop={reduced||test?'demand':'always'}
    camera={{position:[0,0,4.5],fov:40}} gl={{alpha:true,antialias:true,powerPreference:'low-power'}} onCreated={({gl})=>gl.setClearColor(0x000000,0)}>
    <ambientLight intensity={1.7} color="#fff5f9"/><directionalLight position={[2,4,4]} intensity={3} color="#fff1d2"/>
    <pointLight position={[-2,1,2]} intensity={12} color="#ff9dc9"/><pointLight position={[1,-2,-2]} intensity={12} color="#a5cfff"/>
    <Objects kind={kind} open={open} opened={opened}/>
  </Canvas>
}
