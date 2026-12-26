import { useEffect, useMemo, useState } from 'react'
import { saraConfig } from '../config/saraConfig'
import { remaining, zonedTimestamp } from '../lib/countdown'
export function useCountdown(){
  const target=useMemo(()=>zonedTimestamp(saraConfig.countdown),[])
  const [now,setNow]=useState(Date.now)
  useEffect(()=>{const id=window.setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(id)},[])
  return remaining(target,now)
}
