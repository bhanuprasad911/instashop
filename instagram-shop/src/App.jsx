// App.jsx
import React from 'react'
import { Routes, Route, Navigate } from 'react-router' // Ensure 'react-router-dom' is used
import LoginComponent from './components/LoginComponent'
import FirstPageComponent from './components/FirstPageComponent'
import { useAuth } from './context/AuthContext.jsx'

function App() {
  // Correct way to call the custom hook:
  const { user } = useAuth();
  
  return (
    <Routes>
      {/* 1. Root Path: Redirect based on auth status */}
      <Route 
        path='/' 
        element={user ? <Navigate to="/home" /> : <LoginComponent />} 
      />

      {/* 2. Login Path: If already logged in, don't show login again */}
      <Route 
        path='/login' 
        element={user ? <Navigate to="/home" /> : <LoginComponent />} 
      />

      {/* 3. Protected Home Path: Redirect to login if not authenticated */}
      <Route 
        path='/home' 
        element={user ? <FirstPageComponent /> : <Navigate to="/login" />} 
      />
      
      {/* 4. 404 Fallback */}
      <Route path="*" element={<div>Page Not Found</div>} />
    </Routes>
  )
}

export default App