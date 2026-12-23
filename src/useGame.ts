import { createContext, useContext, useSyncExternalStore } from 'react'
import type { Game } from './game'

export const GameCtx = createContext<Game>(null as unknown as Game)

/** Geeft het spel terug en rendert opnieuw bij elke wijziging. */
export function useGame(): Game {
  const g = useContext(GameCtx)
  useSyncExternalStore(g.subscribe, g.getVersion)
  return g
}
