import { createBrowserRouter, Navigate } from 'react-router'
import { DashboardLayout } from './components/layout/DashboardLayout'
import { AddNewPage } from './pages/AddNewPage'
import { AllPostsPage } from './pages/AllPostsPage'
import { EditPostPage } from './pages/EditPostPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PreviewPage } from './pages/PreviewPage'

export const router = createBrowserRouter([
  {
    element: <DashboardLayout />,
    children: [
      { index: true, element: <Navigate to="/posts" replace /> },
      { path: 'posts', element: <AllPostsPage /> },
      { path: 'posts/:id/edit', element: <EditPostPage /> },
      { path: 'add-new', element: <AddNewPage /> },
      { path: 'preview', element: <PreviewPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
