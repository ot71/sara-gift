export function WelcomeReveal() {
  return <div className="welcome-reveal" aria-hidden="true">
    <svg viewBox="0 0 280 220" className="welcome-envelope">
      <defs>
        <linearGradient id="welcome-paper" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fffdfb"/><stop offset=".52" stopColor="#ffd6e7"/><stop offset="1" stopColor="#dccbff"/>
        </linearGradient>
        <linearGradient id="welcome-seal-color" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fff5fc"/><stop offset=".5" stopColor="#df85b0"/><stop offset="1" stopColor="#9c5279"/>
        </linearGradient>
      </defs>
      <g className="welcome-sparks" fill="#b79be4">
        <path d="M27 65l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
        <path d="M247 39l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>
        <path d="M253 145l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>
      </g>
      <g className="welcome-letter">
        <rect x="76" y="52" width="128" height="111" rx="8" fill="#fff7fb" stroke="#d8a8c6" strokeWidth="1.5"/>
        <path d="M140 104c-18-12-24-20-20-28 4-8 14-9 20 0 6-9 16-8 20 0 4 8-2 16-20 28z" fill="#9c5279"/>
        <path d="M102 120h76" stroke="#d8b5de" strokeLinecap="round"/>
      </g>
      <path d="M43 97l97-57 97 57v81a9 9 0 0 1-9 9H52a9 9 0 0 1-9-9z" fill="#f0bad4" stroke="#bd87aa" strokeWidth="1.5"/>
      <path d="M43 97l97 55 97-55v81a9 9 0 0 1-9 9H52a9 9 0 0 1-9-9z" fill="url(#welcome-paper)" stroke="#bd87aa" strokeWidth="1.5"/>
      <path d="M46 181l76-59m112 59l-76-59" fill="none" stroke="#c99dc4" strokeWidth="1.5"/>
      <g className="welcome-flap">
        <path d="M43 97l97-57 97 57-91 55q-6 4-12 0z" fill="url(#welcome-paper)" stroke="#bd87aa" strokeWidth="1.5"/>
      </g>
      <g className="welcome-seal">
        <circle cx="140" cy="143" r="17" fill="url(#welcome-seal-color)" stroke="#fff4fc" strokeWidth="1.5"/>
        <path d="M140 151c-10-7-13-12-10-16 3-4 8-3 10 1 3-4 8-5 10-1 3 4 0 9-10 16z" fill="#fff7fb"/>
      </g>
    </svg>
  </div>
}
