import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import App from './App'
import { Game } from './game'
import { GameCtx } from './useGame'

const game = new Game()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GameCtx.Provider value={game}>
      <App />
    </GameCtx.Provider>
  </StrictMode>,
)
