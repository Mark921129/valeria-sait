import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { FontThemeProvider } from './context/FontTheme';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FontThemeProvider>
      <App />
    </FontThemeProvider>
  </StrictMode>
);