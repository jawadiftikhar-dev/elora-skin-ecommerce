import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/playfair-display/wght.css';
import '@fontsource-variable/playfair-display/wght-italic.css';
import '@fontsource-variable/manrope/wght.css';
import './styles/global.css';
import './styles/components.css';
import './styles/pages.css';
import './styles/account.css';
import './styles/admin.css';
import './styles/animations.css';
import { App } from './routes';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
