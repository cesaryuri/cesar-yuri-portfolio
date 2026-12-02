import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import './styles/tokens.css';
import './styles/base.css';
import './styles/topbar.css';
import './styles/console.css';
import './styles/cartridge.css';
import './styles/sections.css';
import './styles/modal.css';
import './styles/shell.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Analytics />
  </StrictMode>
);
