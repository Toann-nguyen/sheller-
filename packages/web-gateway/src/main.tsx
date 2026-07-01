import React from 'react';
import ReactDOM from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import App from './App';
import './i18n';
import './index.css';
import reportWebVitals from './reportWebVitals';
ReactDOM.createRoot(document.getElementById("root") as any).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <ToastContainer
        position="top-right"
        theme='dark'
        style={{ zIndex: 9999999 }}
        hideProgressBar={true}
        autoClose={5000}
      />
      <Toaster />
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();
