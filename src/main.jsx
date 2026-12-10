import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { LangProvider } from './i18n.jsx'
import { ConfirmProvider, ToastProvider } from './ui.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <LangProvider>
    <ToastProvider>
      <ConfirmProvider>
        <App />
      </ConfirmProvider>
    </ToastProvider>
  </LangProvider>
)
