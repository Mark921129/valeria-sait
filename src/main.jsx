import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { FontThemeProvider } from './context/FontTheme';
import './index.css';

const bgUrl = `${import.meta.env.BASE_URL}assets/bg-school-pin.jpg`;
document.documentElement.style.setProperty('--bg-school', `url(${bgUrl})`);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FontThemeProvider>
      <App />
    </FontThemeProvider>
  </StrictMode>
);