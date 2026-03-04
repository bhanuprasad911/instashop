import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Router } from 'react-router'
import { AuthProvider } from './context/AuthContext.jsx'


// main.jsx
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter> {/* This is the only one you need! */}
     <AuthProvider> 
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
)
