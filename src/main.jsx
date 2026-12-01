import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { FontThemeProvider } from './context/FontTheme';
import { PortfolioPanelProvider } from './context/PortfolioPanel';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FontThemeProvider>
      <PortfolioPanelProvider>
        <App />
      </PortfolioPanelProvider>
    </FontThemeProvider>
  </StrictMode>
);