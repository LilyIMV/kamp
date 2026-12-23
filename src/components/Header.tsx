import { Avatar } from '../chars'
import { PHASES } from '../data'
import { fmt } from '../game'
import { rate } from '../engine'
import { useGame } from '../useGame'

export function Header() {
  const g = useGame()
  const { S, ch, phase } = g
  const { total, ans } = g.totals
  const gotc = Math.min(S.got, phase.need)
  const open = g.quests.filter((q) => !S.quests[q.id]).length
  return (
    <header className="top">
      <div className="brand">
        <button className="seal" id="seal" aria-label="Wissel van personage" onClick={() => g.openPick()}>
          {ch ? <Avatar id={ch.id} /> : '?'}
        </button>
        <div>
          <div className="ministry">Kamp op de Mat</div>
          <div className="whoami">{ch ? 'Jij bent ' + ch.n : 'Kies je personage'}</div>
        </div>
      </div>
      <div className="phase-badge">
        <span className="phase-n">Fase {S.phase} van {PHASES.length}</span>
        <span className="phase-name">{phase.name}</span>
      </div>
      <div className="resources">
        <div className="res"><small>Motivatie 🔥</small><span className="res-val">{fmt(S.v)}</span><span className="res-rate">{fmt(rate(S))} /s</span></div>
        <div className="res xtra"><small>Appjes 💬</small><span className="res-val">{ans} / {total}</span></div>
        <div className="res xtra"><small>Quests ⚠️</small><span className="res-val">{g.quests.length - open} / {g.quests.length}</span></div>
        <div className="res goalbox">
          <small>Doel · {phase.name}</small>
          <span id="goal">{S.done ? 'Alles geregeld 🌴' : fmt(gotc) + ' / ' + fmt(phase.need) + ' 🔥'}</span>
          <div className="bar"><i style={{ width: (S.done ? 100 : (100 * gotc) / phase.need) + '%' }} /></div>
        </div>
      </div>
    </header>
  )
}
