 
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import AuthProvider from './context/AuthContext' 
import Home from './pages/Home'
import Login from './pages/Login'
import ProtectedRoute from './components/ProtectedRoute'
import TodoDashboard from './pages/TodoDashboard'
import GuestRoute from './components/GuestRoute'
import TodoProvider from './context/TodoContext'  
import Register from './pages/Register'
 

function RootLayout(){
  return (
    <>
    <Navbar />
    <Outlet />
    </>
  )
}

const router=createBrowserRouter([
  {
    path:'/',
    element:<RootLayout />,
    children:[
      {path:'/',element:<Home />},
      {path:'/register',
        element:(
          <GuestRoute>
            <Register />
          </GuestRoute>
        )
      },
      {path:'/login',element:(
      <GuestRoute>
        <Login />
      </GuestRoute>
      )},
      {
        path:'/todos',
        element:(
          <ProtectedRoute>
            <TodoProvider>
              <TodoDashboard />
            </TodoProvider>
          </ProtectedRoute>
        )
      }
    ]

  }
])
function App() {
  
  return (
    <AuthProvider> 
      <RouterProvider router={router} />
    </AuthProvider>
  )
}

export default App
