import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ErrorBoundary } from './components/ErrorBoundary'
import { LocaleProvider } from './lib/locale'
import { App } from './App'
import './index.css'

createRoot(document.getElementById('root') as HTMLElement).render(
  <LocaleProvider>
    <ErrorBoundary>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ErrorBoundary>
  </LocaleProvider>,
)
