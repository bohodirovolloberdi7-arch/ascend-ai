import { createBrowserRouter } from 'react-router-dom'
import Layout from './Layout'
import DashboardPage from '@/modules/dashboard/DashboardPage'

// Placeholder pages for modules not yet built in Stage 1 — each will
// become its own module folder per the architecture doc (Stage 2+).
function Placeholder({ label }: { label: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-light font-body text-slate-400 dark:bg-surface-dark">
      {label} — скоро
    </div>
  )
}

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <DashboardPage /> },
      { path: '/routine', element: <Placeholder label="Режим дня" /> },
      { path: '/study', element: <Placeholder label="Учеба" /> },
      { path: '/assistant', element: <Placeholder label="AI-ассистент" /> },
      { path: '/more', element: <Placeholder label="Еще" /> }
    ]
  }
])
