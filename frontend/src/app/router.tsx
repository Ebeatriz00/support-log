import { createBrowserRouter, Navigate } from 'react-router'
import { RequireAuth } from '../features/auth/RequireAuth'
import { MainLayout } from '../layouts/MainLayout'
import { DashboardPage } from '../pages/DashboardPage'
import { InboxPage } from '../pages/InboxPage'
import { LoginPage } from '../pages/LoginPage'
import { NewIncidentPage } from '../pages/NewIncidentPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { SolutionsPage } from '../pages/SolutionsPage'

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { index: true, element: <Navigate to="/incidents" replace /> },
          { path: 'dashboard', element: <DashboardPage /> },
          { path: 'incidents/new', element: <NewIncidentPage /> },
          { path: 'incidents/:id?', element: <InboxPage /> },
          { path: 'solutions', element: <SolutionsPage /> },
        ],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])
