import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import FightView from './engine/FightView.tsx'
import { initializeAudio } from './audioManager'

// ?engine runs the new engine's test fight while the rebuild is in progress
const params = new URLSearchParams(location.search)
const TEST_TEXTS = {
  roundCalls: ['ROUND 1', 'ROUND 2', 'FINAL ROUND'], fight: 'FIGHT!', ko: 'K.O.', timeUp: 'TIME', draw: 'DRAW',
  finish: 'FINISH THEM', finisherDone: 'FATALITY', wins: (n: string) => `${n} WINS`, perfect: 'FLAWLESS',
  comboTitles: ['AGITATED', 'ORGANIZED', 'OCCUPIED', 'REVOLTED', 'TOTAL'],
}
if (params.has('engine')) initializeAudio()

createRoot(document.getElementById('root')!).render(
  params.has('engine')
    ? <FightView p1={params.get('p1') ?? 'khayati'} p2={params.get('p2') ?? 'bureaucrat'} texts={TEST_TEXTS} bg="/assets/arenas/scislacbusorez/p_bg.png" aiLevel={Number(params.get('ai') ?? 0.5)} />
    : <StrictMode><App /></StrictMode>,
)
