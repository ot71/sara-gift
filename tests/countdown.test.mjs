import test from 'node:test'
import assert from 'node:assert/strict'
import { zonedTimestamp, remaining } from '../src/lib/countdown.ts'
test('le compte à rebours cible minuit au Maroc', () => {
  const ts=zonedTimestamp({year:2027,month:1,day:1,hour:0,timeZone:'Africa/Casablanca'})
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Casablanca',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(ts).map(p=>[p.type,p.value]))
  assert.deepEqual([parts.year,parts.month,parts.day,parts.hour,parts.minute],['2027','01','01','00','00'])
})
test('décompte et passage de la date', () => {
  assert.deepEqual(remaining(90061000,0),{days:1,hours:1,minutes:1,seconds:1,done:false})
  assert.deepEqual(remaining(10,20),{days:0,hours:0,minutes:0,seconds:0,done:true})
  assert.equal(remaining(10,10).done,true)
})
