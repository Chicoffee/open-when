import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/iosevka-charon/400.css'
import '@fontsource/iosevka-charon/700.css'
import '@fontsource/istok-web/400.css'
import '@fontsource/istok-web/700.css'
import '@fontsource/indie-flower/400.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)