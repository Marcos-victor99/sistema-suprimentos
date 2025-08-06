import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import { AppProviders } from '@/app/providers/AppProviders'
import { AppRouter } from '@/routing/AppRouter'

import '@/globals.css'
import '@/design-system/styles/themes.css'

// Remove loading fallback
const loadingElement = document.getElementById('loading-fallback')
if (loadingElement) {
  loadingElement.style.display = 'none'
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppProviders>
        <AppRouter />
      </AppProviders>
    </BrowserRouter>
  </React.StrictMode>
)