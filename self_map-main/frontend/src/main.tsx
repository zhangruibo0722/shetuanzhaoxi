/**
 * Main Entry Point - Club Matching App
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import ClubMatch from './pages/ClubMatch';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ClubMatch />
  </React.StrictMode>
);
