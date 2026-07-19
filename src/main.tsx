import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';

// ⚡ Activate the UTC plugin once at the top of your file
dayjs.extend(utc);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
