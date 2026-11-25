import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { PolyglotProvider } from './i18n/PolyglotContext';
import { DialogProvider } from './components/dialogs/DialogProvider';
import { ThemeProvider } from './theme/ThemeContext';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <PolyglotProvider>
        <DialogProvider>
          <App />
        </DialogProvider>
      </PolyglotProvider>
    </ThemeProvider>
  </React.StrictMode>
);
