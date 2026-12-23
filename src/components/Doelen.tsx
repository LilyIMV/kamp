import { PHASES } from '../data'
import { Avatar } from '../chars'
import { fmt } from '../game'
import { useGame } from '../useGame'

export function CharCard() {
  const g = useGame()
  const ch = g.ch
  if (!ch) return <section className="card" id="charcard" />
  return (
    <section className="card" id="charcard">
      <div className="av"><Avatar id={ch.id} /></div>
      <div>
        <b>{ch.n}</b>
        <div className="perk">⭐ {ch.perk}</div>
        <button className="linkbtn" onClick={() => g.openPick()}>Ander personage</button>
      </div>
    </section>
  )
}

export function Doelen() {
  const g = useGame()
  const { S, phase } = g
  const qs = g.quests
  const open = qs.filter((q) => !S.quests[q.id])
  const { total, left, ans } = g.totals
  const gotc = Math.min(S.got, phase.need)
  const goals = [
    { t: '1. Alle appjes beantwoorden', n: ans + ' / ' + total, pct: total ? ans / total : 1, done: left === 0 },
    { t: '2. Alle side quests oplossen', n: qs.length - open.length + ' / ' + qs.length, pct: (qs.length - open.length) / qs.length, done: !open.length },
    { t: '3. Genoeg motivatie kweken in de stroom', n: fmt(gotc) + ' / ' + fmt(phase.need) + ' 🔥', pct: gotc / phase.need, done: S.got >= phase.need },
  ]
  const hint = S.done ? '' : left ? 'Beantwoord eerst alle appjes in de groepsapp. Elke golf telt mee voor je motivatie.'
    : open.length ? 'Appjes klaar! Los nu de side quests op.'
    : S.got < phase.need ? 'Appjes en quests zijn af. Kweek de rest van de motivatie met het Loket, de vrienden en power-ups.'
    : 'Klaar! Jullie gaan zo door.'
  return (
    <section className="card doelen">
      <div className="dhead"><h2>📋 Doelen deze fase</h2><span className="muted" id="clock">{g.clock()}</span></div>
      <div className="muted" id="sub" style={{ fontSize: 13 }}>{phase.sub}</div>
      <ol className="track" id="track" aria-label="Fases">
        {PHASES.map((x, i) => {
          const st = S.done || i + 1 < S.phase ? 'done' : i + 1 === S.phase ? 'now' : 'next'
          return <li key={x.name} className={st}><i>{st === 'done' ? '✔' : i + 1}</i><span>{x.name}</span></li>
        })}
      </ol>
      <ol className="goals" id="goals">
        {goals.map((x) => (
          <li key={x.t} className={x.done ? 'done' : ''}>
            <span className="chk">{x.done ? '✔' : '☐'}</span>
            <div className="gt"><b>{x.t}</b><br /><span className="muted">{x.n}</span>
              <div className="bar"><i style={{ width: Math.round(100 * Math.min(1, x.pct)) + '%' }} /></div>
            </div>
          </li>
        ))}
      </ol>
      <div id="hint" className="muted">{hint}</div>
    </section>
  )
}
