import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import { AppProviders } from '@/app/providers/AppProviders'
import { Router } from '@/app/router/Router'

import '@/globals.css'

// Remove loading fallback
const loadingElement = document.getElementById('loading-fallback')
if (loadingElement) {
  loadingElement.style.display = 'none'
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppProviders>
        <Router />
      </AppProviders>
    </BrowserRouter>
  </React.StrictMode>
)