// src/main.tsx (or index.tsx - this is your entry file)
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './app/App.tsx';
import { AuthProvider } from './app/context/AuthContext.tsx';
import './styles/index.css';
// Mount the app with AuthProvider wrapping everything
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);