import { THEMES } from '../data'
import { Avatar, CHARS } from '../chars'
import { night } from '../engine'
import { useGame } from '../useGame'

const ORDER = ['rosanus', 'lilianne', 'hidster', 'fakaka', 'tjallerino', 'parne']

/** Illustratie van de zes vrienden bij de huidige fase. */
export function Scene() {
  const g = useGame()
  const { S, phase } = g
  const T = THEMES[S.phase - 1]
  const id = 'sk' + S.phase
  const sender = g.cur && !g.busy ? g.cur.n : ''
  return (
    <section className="scene">
      <div className="scene-bar"><span>{phase.name}{S.dest ? ' · ' + S.dest : ''}</span><span>{g.clock()}</span></div>
      <div id="scene">
        <svg className="sc" viewBox="0 0 600 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={'De zes vrienden bij fase ' + phase.name}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={T.sky[0]} /><stop offset="1" stopColor={T.sky[1]} /></linearGradient>
          </defs>
          <rect width="600" height="170" fill={`url(#${id})`} />
          <text x="470" y="52" fontSize="38">{T.sun}</text>
          <path d="M0 110Q120 70 240 105T480 100T600 95V170H0Z" fill={T.hill} />
          <rect y="128" width="600" height="42" fill={T.gr} />
          {S.phase === 5 && <><ellipse cx="300" cy="150" rx="150" ry="16" fill="#3fb6d9" stroke="#fff" strokeWidth="3" /><text x="378" y="149" fontSize="18">🏊</text></>}
          {S.phase === 3 && S.dest && <text x="300" y="100" fontSize="14" textAnchor="middle" fill="#2a3a55" fontWeight="700">{S.dest}</text>}
          {T.props.map(([x, y, e, fs], i) => <text key={i} x={x} y={y} fontSize={fs} textAnchor="middle">{e}</text>)}
          {ORDER.map((cid, i) => {
            const c = CHARS.find((x) => x.id === cid)!
            const x = 60 + i * 84, me = S.char === cid, y = me ? 84 : 90, sz = me ? 64 : 56
            return (
              <g key={cid}>
                <Avatar id={cid} x={x} y={y} width={sz} height={sz} style={{ clipPath: 'circle(48%)' }} />
                <circle cx={x + sz / 2} cy={y + sz / 2} r={sz / 2} fill="none" stroke={me ? '#b3261e' : '#fff'} strokeWidth={me ? 4 : 2} />
                <text x={x + sz / 2} y={y + sz + 14} fontSize="11" textAnchor="middle" fill="#1f2a3a" fontWeight="700">{c.n + (me ? ' (jij)' : '')}</text>
                {cid === 'rosanus' && night(S) && <text x={x + sz - 4} y={y - 2} fontSize="20">💤</text>}
                {sender && c.n === sender && <text x={x + sz - 6} y={y - 2} fontSize="22">💬</text>}
              </g>
            )
          })}
          {S.done && <text x="300" y="30" fontSize="22" textAnchor="middle" fontWeight="700" fill="#1f2a3a">Weer thuis! 💛</text>}
        </svg>
      </div>
    </section>
  )
}
