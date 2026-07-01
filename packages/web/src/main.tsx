// import 'antd/dist/reset.css';
import { initLocalStorage } from "core-store";
import React from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from 'react-hot-toast';
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import App from './App';
import './based/styles/animation-leftmenu.css';
import './based/styles/date-ranger.css';
import './i18n';

const router = createBrowserRouter(createRoutesFromElements(<Route path='*' element={<App />} />));
initLocalStorage(localStorage, "web")
ReactDOM.createRoot(document.getElementById("root") as any).render(
    <React.StrictMode>
        <RouterProvider router={router} />
        <ToastContainer
            position="top-right"
            theme='dark'
            draggable
            style={{ zIndex: 9999999 }}
            hideProgressBar={true}
            autoClose={5000}
        />
        <Toaster />
    </React.StrictMode>
);