import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.tsx'
import { BooksProvider } from './context/BooksProvider'
import { ToastProvider } from './context/ToastProvider'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <BooksProvider>
          <App />
        </BooksProvider>
      </ToastProvider>
    </BrowserRouter>
  </StrictMode>,
)
