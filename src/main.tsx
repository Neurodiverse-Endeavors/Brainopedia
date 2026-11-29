import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async' 
import { Analytics } from '@vercel/analytics/react'
import App from './App.tsx'
import './styles/globals.css'

// Auto-recover from stale lazy-loaded chunks after a new Vercel deployment
window.addEventListener('vite:preloadError', () => {
  const reloadedKey = 'brainopedia-chunk-reload';
  if (!sessionStorage.getItem(reloadedKey)) {
    sessionStorage.setItem(reloadedKey, 'true');
    window.location.reload();
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <App />
      <Analytics />
    </HelmetProvider>
  </StrictMode>,
)