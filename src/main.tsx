import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { BrowserRouter } from "react-router-dom";
import App from './App.tsx';
import { GymProvider } from './GymContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <GymProvider>
        <App />
      </GymProvider>
    </BrowserRouter>
  </StrictMode>,
);

