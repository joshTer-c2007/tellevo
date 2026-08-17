// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { DatabaseProvider } from './context/DatabaseContext'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <DatabaseProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </DatabaseProvider>,
)