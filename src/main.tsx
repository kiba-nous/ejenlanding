import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { trackAiReferral } from './utils/analytics';
import './index.css';

// The root may already hold prerendered markup (scripts/prerender.mjs).
// createRoot replaces it rather than hydrating, because the visitor's saved
// language and today's date can legitimately differ from the build.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

trackAiReferral();
