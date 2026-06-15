import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import 'boxicons/css/boxicons.min.css'
import 'material-symbols/index.css'
import '@fontsource/inter/300.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/inter/800.css'
import '@fontsource/outfit/400.css'
import '@fontsource/outfit/500.css'
import '@fontsource/outfit/600.css'
import '@fontsource/outfit/700.css'
import '@fontsource/plus-jakarta-sans/300.css'
import '@fontsource/plus-jakarta-sans/400.css'
import '@fontsource/plus-jakarta-sans/500.css'
import '@fontsource/plus-jakarta-sans/600.css'
import '@fontsource/plus-jakarta-sans/700.css'
import '@fontsource/plus-jakarta-sans/800.css'
import { setupAuthFetchInterceptor, setupIdleTimeout } from './lib/auth.js'
import toast from 'react-hot-toast'
import { appConfirm } from './lib/confirm.js'

if (typeof window !== 'undefined') {
  window.alert = (message) => {
    if (!message) return;
    const msg = String(message).toLowerCase();
    if (msg.includes('gagal') || msg.includes('error') || msg.includes('salah') || msg.includes('belum') || msg.includes('silakan') || msg.includes('tidak') || msg.includes('maaf')) {
      toast.error(message, { duration: 4000 });
    } else if (msg.includes('berhasil') || msg.includes('sukses')) {
      toast.success(message, { duration: 4000 });
    } else {
      toast(message, { icon: 'ℹ️', duration: 4000 });
    }
  };
  window.appConfirm = appConfirm;
}

setupAuthFetchInterceptor()
setupIdleTimeout()

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)
