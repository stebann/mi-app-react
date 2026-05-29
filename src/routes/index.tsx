import { createBrowserRouter, Navigate } from 'react-router-dom'
import LoginPage from '../pages/Login/LoginPage'
import NotFoundPage from '../pages/NotFound/NotFoundPage'
import ShowcasePage from '../pages/Showcase/ShowcasePage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/showcase" replace />,
  },
  {
    path: '/showcase',
    element: <ShowcasePage />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])
