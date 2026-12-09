import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { reduceMotion } from './gsap'
import './index.css'

// Hide animated elements before first paint so they don't flash, unless the
// visitor asked for reduced motion (then everything simply shows).
if (!reduceMotion()) document.documentElement.classList.add('js-anim')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
