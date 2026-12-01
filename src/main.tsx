import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/nunito/400.css'
import '@fontsource/nunito/600.css'
import '@fontsource/nunito/700.css'
import '@fontsource/nunito/800.css'
import '@fontsource/grand-hotel/400.css'
import './simulator/sim.css'
import { SimShell } from './simulator/SimShell'
import { instagram } from './sims/instagram'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SimShell sim={instagram} />
  </StrictMode>,
)
