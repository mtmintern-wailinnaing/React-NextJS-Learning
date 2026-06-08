
import './App.css'

import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './pages/Home'
import About from './pages/About'
import NotFound from './pages/NotFound'
import Register from './pages/Register'
import ConditionalPage from './pages/ConditionalPage';
import { ProductList } from './components/ProductList';

const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/about', element: <About /> },
  { path: '/register', element: <Register /> },
  { path: '*', element: <NotFound /> },
  { path: '/conditional-page', element: <ConditionalPage /> },
  { path: '/products', element: <ProductList /> }

])
function App() {
  return <RouterProvider router={router} />

}

export default App
