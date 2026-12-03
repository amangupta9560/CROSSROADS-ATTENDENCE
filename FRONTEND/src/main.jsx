import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <App />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3800,
            style: {
              background: '#0f172a',
              color: '#f8fafc',
              border: '1px solid rgba(200, 140, 50, 0.35)',
              borderRadius: '0.75rem',
              fontFamily: "var(--font-sans)",
              fontSize: '0.875rem',
              boxShadow: '0 16px 38px rgba(2, 6, 23, 0.45)',
            },
            success: {
              duration: 3400,
              iconTheme: { primary: '#10b981', secondary: '#06281e' },
            },
            error: {
              duration: 4500,
              iconTheme: { primary: '#ef4444', secondary: '#ffffff' },
            },
          }}
        />
      </BrowserRouter>
    </MotionConfig>
  </StrictMode>,
)
