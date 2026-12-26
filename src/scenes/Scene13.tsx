import type { SceneProps } from './types'
import { Action, Kicker } from '../components/SceneUI'

export default function Scene13({ m, restart }: SceneProps) {
  const [greeting, wishes, invitation] = m.closingInvitation
  return <div className="invitation-scene">
    <Kicker>UNE DERNIÈRE INVITATION</Kicker>
    <div className="invitation-card">
      <svg className="invitation-art" viewBox="0 0 220 92" aria-hidden="true">
        <g className="invitation-sparkles" fill="currentColor">
          <path d="M35 20l2.5 7.5L45 30l-7.5 2.5L35 40l-2.5-7.5L25 30l7.5-2.5z"/>
          <path d="M181 12l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>
          <circle cx="58" cy="58" r="2"/><circle cx="165" cy="65" r="2.5"/>
        </g>
        <path className="invitation-heart-back" d="M112 74C91 61 70 46 73 29c3-19 27-23 39-5 12-18 36-14 39 5 3 17-18 32-39 45z"/>
        <path className="invitation-heart-front" d="M105 78C84 65 63 50 66 33c3-19 27-23 39-5 12-18 36-14 39 5 3 17-18 32-39 45z"/>
      </svg>
      <h1>{greeting}</h1>
      <p>{wishes}</p>
      <p className="invitation-request">{invitation}</p>
    </div>
    <Action effect="portal" onClick={restart}>RECOMMENCER CETTE MAGIE</Action>
  </div>
}
