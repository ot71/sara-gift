export type ZonedDate = { year: number; month: number; day: number; hour: number; timeZone: string }
export function zonedTimestamp(date: ZonedDate): number {
  const target = Date.UTC(date.year, date.month-1, date.day, date.hour)
  const formatter = new Intl.DateTimeFormat('en-GB', { timeZone: date.timeZone, year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23' })
  let instant = target
  for (let i=0;i<4;i++) {
    const parts = Object.fromEntries(formatter.formatToParts(new Date(instant)).map(p=>[p.type,p.value]))
    const represented = Date.UTC(+parts.year,+parts.month-1,+parts.day,+parts.hour,+parts.minute,+parts.second)
    const correction = target - represented
    instant += correction
    if (!correction) break
  }
  return instant
}
export function remaining(target: number, now: number) {
  const seconds = Math.max(0, Math.floor((target-now)/1000))
  return { days: Math.floor(seconds/86400), hours: Math.floor(seconds/3600)%24, minutes: Math.floor(seconds/60)%60, seconds: seconds%60, done: now >= target }
}
