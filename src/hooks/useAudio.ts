import { useCallback, useEffect, useRef, useState } from 'react'
export type MusicMode='piano'|'cinema'|'celebration'
export type SoundEffect='star'|'gift'|'firework'|'rose'
const chords=[[48,55,59,64],[45,52,59,60],[41,48,55,60],[43,50,57,59],[48,55,62,64],[40,47,55,59],[41,48,57,60],[43,50,55,62]]
const melody=[76,0,74,71,72,0,71,67,69,72,0,76,74,0,71,69,76,79,0,74,71,0,67,71,72,0,69,67,74,71,0,67]
type Engine={ctx:AudioContext;master:GainNode;reverb:ConvolverNode;timer:number;step:number;next:number}
export function useAudio(volumeDefault:number){
  const ref=useRef<Engine|null>(null), [playing,setPlaying]=useState(false),[muted,setMuted]=useState(false)
  const [volume,setVolume]=useState(volumeDefault),[mode,setMode]=useState<MusicMode>('piano'),[available,setAvailable]=useState(true)
  const note=useCallback((e:Engine,midi:number,at:number,level:number,length:number,pad=false)=>{
    const amp=e.ctx.createGain();amp.gain.setValueAtTime(0,at);amp.gain.linearRampToValueAtTime(level,at+(pad?.18:.018))
    amp.gain.exponentialRampToValueAtTime(.0001,at+length);amp.connect(e.master);amp.connect(e.reverb)
    for(const [ratio,amount] of [[1,1],[2,.22],[3,.07],[4.01,.035]]){
      const osc=e.ctx.createOscillator(),g=e.ctx.createGain();osc.type='sine';osc.frequency.value=440*Math.pow(2,(midi-69)/12)*ratio;g.gain.value=amount
      osc.connect(g);g.connect(amp);osc.onended=()=>{osc.disconnect();g.disconnect()};osc.start(at);osc.stop(at+length+.05)
    }
    window.setTimeout(()=>amp.disconnect(),(length+1)*1000)
  },[])
  const pause=useCallback(()=>{const e=ref.current;if(e){clearInterval(e.timer);e.master.gain.setTargetAtTime(0,e.ctx.currentTime,.06)}setPlaying(false)},[])
  const play=useCallback(async()=>{
    try{
      let e=ref.current
      if(!e){
        const ctx=new AudioContext(),master=ctx.createGain(),reverb=ctx.createConvolver(),impulse=ctx.createBuffer(2,ctx.sampleRate*2,ctx.sampleRate)
        for(let c=0;c<2;c++){const d=impulse.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3)*.35}
        reverb.buffer=impulse;const wet=ctx.createGain();wet.gain.value=.28;reverb.connect(wet);wet.connect(master);master.gain.value=0;master.connect(ctx.destination)
        e=ref.current={ctx,master,reverb,timer:0,step:0,next:0}
      }
      await e.ctx.resume();clearInterval(e.timer);e.master.gain.setTargetAtTime(muted?0:volume,e.ctx.currentTime,.06);e.next=e.ctx.currentTime+.05
      const engine=e
      const tick=()=>{while(engine.next<engine.ctx.currentTime+.18){
        const beat=engine.step%8,chord=chords[Math.floor(engine.step/8)%chords.length]
        if(beat===0){note(engine,chord[0],engine.next,.12,2.7);if(mode==='cinema')chord.slice(1).forEach(n=>note(engine,n,engine.next,.025,3,true))}
        note(engine,chord[[0,1,2,3,1,2,3,2][beat]]+12,engine.next,.045,1.8)
        const m=melody[engine.step%melody.length];if(m)note(engine,m,engine.next+.015,.06,2.1)
        engine.step++;engine.next+=mode==='celebration'?.32:mode==='cinema'?.52:.43
      }}
      tick();engine.timer=window.setInterval(tick,70);setPlaying(true)
    }catch{setAvailable(false)}
  },[muted,volume,mode,note])
  useEffect(()=>{const e=ref.current;if(e)e.master.gain.setTargetAtTime(playing&&!muted?volume:0,e.ctx.currentTime,.06)},[playing,muted,volume])
  const changeMode=(m:MusicMode)=>{pause();setMode(m)}
  const sound=useCallback((type:SoundEffect)=>{
    const e=ref.current;if(!e||!playing||muted)return
    const notes=type==='firework'?[72,76,79,84,88]:type==='gift'?[60,67,72]:type==='rose'?[67,71,76]:[79,84]
    notes.forEach((n,i)=>note(e,n,e.ctx.currentTime+.03+i*.07,.025,1.2))
  },[playing,muted,note])
  useEffect(()=>()=>{const e=ref.current;if(e){clearInterval(e.timer);void e.ctx.close()}},[])
  return {playing,muted,volume,mode,available,play,pause,setMuted,setVolume,changeMode,sound}
}
