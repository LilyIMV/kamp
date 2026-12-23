import { useGame } from '../useGame'

/** Hulpbot: laat de beste volgende stap zien. */
export function Bot() {
  const g = useGame()
  const a = g.advice()
  return (
    <div className="card bot" id="bot" aria-live="polite">
      <div className="bav">🤖</div>
      <div className="bb">
        <small>Hulpbot · beste volgende stap</small>
        <span>{a.t}</span>
        {a.b && <><br /><button onClick={() => g.botAction(a.a!)}>{a.b}</button></>}
      </div>
    </div>
  )
}
