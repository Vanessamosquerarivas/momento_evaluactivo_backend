import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import PrimerComponente from './PtimerComponente'
import SegundoComponente from './SegundoComponente'
import TercerComponente from './TercerComponente'
import './index.css'


createRoot(document.getElementById('root')).render(
  <StrictMode>

     <PrimerComponente />

    <SegundoComponente>
      <TercerComponente  />
      <TercerComponente  />
      <TercerComponente />
      <TercerComponente  />
    </SegundoComponente>
   
  </StrictMode>,
)
