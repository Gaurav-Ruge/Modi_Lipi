import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="bottom-right"
        toastOptions={{
          className: '!bg-ink-800 !text-gray-100 !border !border-ink-600/50 !rounded-xl !shadow-glass',
          duration: 4000,
        }}
      />
    </BrowserRouter>
  </StrictMode>,
)
