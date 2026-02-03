import { Navigate, createBrowserRouter } from 'react-router-dom'
import Layout from './pages/layout'
import AllBooks from './pages/allbooks'

const routes = createBrowserRouter([
  {
    path: '',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Navigate to="/allbooks" />,
      },
      {
        path: '/allbooks',
        element: <AllBooks />,
      },
    ],
  },
])

export { routes }