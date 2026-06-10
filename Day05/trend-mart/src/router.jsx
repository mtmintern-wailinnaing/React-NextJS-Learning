import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import CatalogPage from "./pages/CatalogPage";
import ShopPage from "./pages/ShopPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import RegisterPage from "./components/RegisterPage";
import LoginPage from "./components/LoginPage";
import NotFoundPage from "./pages/NotFoundPage"; 
import CartProvider from "./context/CartContext";
import ToastProvider from "./context/ToastContext";

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
        <ToastProvider>
        <CartProvider><App /></CartProvider>
        </ToastProvider>
    ),
    children: [
      { path: '/', element: <CatalogPage /> },
      { path: '/shop', element: <ShopPage /> },
      { path: '/product/:id', element: <ProductDetailPage /> },
      { path: '/register', element: <RegisterPage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '*', element: <NotFoundPage /> }
    ]
  }
]);