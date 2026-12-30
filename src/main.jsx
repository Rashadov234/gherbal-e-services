import './styles/global.css'; // first, so that component styles can override it
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { LANGUAGE } from './config.js';
import { t } from './i18n/index.js';

document.documentElement.lang = LANGUAGE;
document.documentElement.dir = LANGUAGE === 'ar' ? 'rtl' : 'ltr';
document.title = t('pageTitle').replace('\u2011', '-'); // plain hyphen in the browser tab

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
