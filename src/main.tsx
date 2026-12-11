import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.tsx'
import AuditPage from './Pages/AuditPage.tsx'
import EnrolledPage from './Pages/EnrolledPage.tsx'
import { reportWebVitals } from './reportWebVitals'

const pathname = window.location.pathname

const currentPage = pathname.startsWith('/internship')
  ? <EnrolledPage />
  : pathname.startsWith('/audit')
    ? <AuditPage />
    : <App />

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      {currentPage}
    </HelmetProvider>
  </StrictMode>,
)

reportWebVitals()
