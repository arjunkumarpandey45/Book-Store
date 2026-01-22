
import { createRoot } from 'react-dom/client'

import { BrowserRouter } from 'react-router-dom'
import React from 'react'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './components/Context/AuthProvider.jsx'

createRoot(document.getElementById('root')).render(
 <BrowserRouter>
    <AuthProvider>
      <App />
    </AuthProvider>
  </BrowserRouter>
)
