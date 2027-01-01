import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { applyLook, savedSize, savedTheme } from './chrome.ts';
import './index.css';

applyLook(savedTheme(), savedSize()); // dark / light and letter size before the first paint

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
