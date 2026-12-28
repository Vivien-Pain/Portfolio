import { createBrowserRouter } from 'react-router'
import Home from '../App'
import ProjectDetail from '../pages/ProjectDetail'

export const router = createBrowserRouter([
  { path: '/', Component: Home },
  { path: '/projets/:slug', Component: ProjectDetail },
  { path: '/projects/:slug', Component: ProjectDetail },
  { path: '*', Component: Home },
])
