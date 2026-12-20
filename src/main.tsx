import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/app.css';
import { App } from './components/App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Offline-ondersteuning waar dat mag (niet in ingesloten frames of zonder https).
if ('serviceWorker' in navigator && window.top === window.self && location.protocol === 'https:') {
  addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => { /* geen offline-modus */ });
  });
}
