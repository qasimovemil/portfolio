import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './shared/styles/globals.css'
import App from './app/App'

// Performance monitoring
if (import.meta.env.DEV) {
  // Enable React DevTools profiler in development
  import('@react-three/fiber').then(() => {
    // Optional: Add additional dev tools
  })
}

// Prevent memory leaks
const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('Root element not found')
}

const root = createRoot(rootElement)

root.render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Service Worker registration (optional for PWA)
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.log('SW registration failed: ', err)
    })
  })
}
