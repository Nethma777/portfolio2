import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Shared styles come first, so each section's own styles can override them.
import './styles/tokens.css';
import './styles/global.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
