import { useRef } from 'react'
import { clickPower } from '../engine'
import { CREW } from '../data'
import { own } from '../engine'
import { fmt } from '../game'
import { useGame } from '../useGame'

export function Loket() {
  const g = useGame()
  const { S } = g
  const paper = useRef<HTMLDivElement>(null)
  const onClick = (e: React.MouseEvent) => {
    const box = paper.current?.getBoundingClientRect()
    g.click(e.clientX && box ? e.clientX - box.left : null)
  }
  return (
    <section className="card loket">
      <h2>🏕️ Het Loket</h2>
      <div className="paper" id="paper" ref={paper}>
        <div className="paper-title">Planningsformulier zomerkamp</div>
        <div className="paper-lines">Betreft: zomerkamp · Kenmerk: KOM/{(S.clicks % 10000) + 1000}</div>
        <div className="boxes">
          {Array.from({ length: 8 }, (_, i) => (
            <i key={i} className={i < g.formFill ? 'f' : ''}>{i < g.formFill ? '✔' : ''}</i>
          ))}
        </div>
        <span key={g.stampKey} className={'stamp' + (g.stampKey ? ' on' : '')}>AFGEHANDELD</span>
        <div key={g.flipKey} id="gym" className={g.flipKey ? 'flip' : ''} aria-hidden="true">🤸</div>
        <button id="click" onClick={onClick}>Kweek enthousiasme 🌱</button>
        <div className="muted" id="power">
          +{fmt(clickPower(S))} per klik{S.boost > 0 ? ' · ☕ 3× nog ' + Math.ceil(S.boost) + ' s' : ''}
        </div>
        <div id="crew" aria-hidden="true">{CREW.map((c) => c.i.repeat(Math.min(6, own(S, c.id)))).join('')}</div>
        {g.pops.map((p) => (
          <span key={p.id} className="pop" style={{ left: p.x != null ? p.x : '50%', top: 60 }}>{p.text}</span>
        ))}
      </div>
    </section>
  )
}
