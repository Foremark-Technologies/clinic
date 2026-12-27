import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { staffLogin } from './staff';

if (/^\/(?:staff|login|admin)\/?$/.test(window.location.pathname)) {
  window.location.replace(staffLogin);
} else {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
