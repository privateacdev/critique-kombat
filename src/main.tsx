import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import GameView from './engine/GameView.tsx'

// The rebuilt game is the default; ?old opens the previous version.
const old = new URLSearchParams(location.search).has('old')

createRoot(document.getElementById('root')!).render(
  old ? <StrictMode><App /></StrictMode> : <GameView />,
)
