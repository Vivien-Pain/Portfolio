import { createBrowserRouter } from 'react-router'
import Home from '@/pages/HomePage'
import ProjectDetail from '@/pages/ProjectDetailPage'

export const router = createBrowserRouter([
  { path: '/', Component: Home },
  { path: '/projets/:slug', Component: ProjectDetail },
  { path: '/projects/:slug', Component: ProjectDetail },
  { path: '*', Component: Home },
])
