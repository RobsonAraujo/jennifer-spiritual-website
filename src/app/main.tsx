import '@fontsource-variable/montserrat/wght.css';
import '@fontsource-variable/playfair-display/wght.css';
import '@fontsource/libre-baskerville/latin-400-italic.css';
import '@/styles/index.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';

const root = document.getElementById('root');
if (!root) throw new Error('Root element #root not found');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
