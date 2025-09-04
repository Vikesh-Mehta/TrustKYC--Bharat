import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { KYCProvider } from './context/KYCContext';
import { Toaster } from 'react-hot-toast';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <KYCProvider>
      <App />
      <Toaster 
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
    </KYCProvider>
  </React.StrictMode>
);
