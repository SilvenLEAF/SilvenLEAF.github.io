import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import reportWebVitals from './reportWebVitals';

import './index.scss';

const root = document.getElementById('root');
if (!root) throw new Error('Root element not found');

createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Use ?vitals in a production URL to inspect metrics locally in the console.
if (import.meta.env.DEV || new URLSearchParams(window.location.search).has('vitals')) {
  reportWebVitals(console.log);
}
