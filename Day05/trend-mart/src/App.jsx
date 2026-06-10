// src/App.jsx
import { useState } from 'react';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import CatalogPage from './pages/CatalogPage';
import ProductDetailPage from './pages/ProductDetailPage';

function RootLayout() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  //  CRUD Action: Add item or increment quantity
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true); // Auto-open sidebar panel to give instant feedback
  };

  // CRUD Action: Update quantities inline
  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0) // Remove automatically if counter drops below 1
    );
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-12 relative overflow-x-hidden">
      {/* Pass cart size down to Navbar badge display */}
      <Navbar cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} onCartOpen={() => setIsCartOpen(true)} />

      {/* Context Router Delivery: Passes state variables seamlessly into children pages */}
      <Outlet context={{ addToCart }} />

      
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
 
          <div
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          ></div> 
          <div className="w-full max-w-md bg-white h-full shadow-2xl p-6 flex flex-col justify-between relative z-10 animate-slide-in">
            <div>
              <div className="flex justify-between items-center pb-4 border-b">
                <h2 className="text-lg font-black uppercase text-slate-800">Your Cart Basket</h2>
                <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-slate-900 font-bold text-sm">✕ Close</button>
              </div>

              {/* Cart List Streaming */}
              <div className="mt-6 space-y-4 overflow-y-auto max-h-[65vh] pr-1">
                {cart.length === 0 ? (
                  <p className="text-center text-sm text-gray-400 py-12">Your cart is empty, Bro!</p>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex gap-4 p-3 bg-slate-50 rounded-xl border border-gray-100">
                      <img src={item.image} alt={item.title} className="w-12 h-12 object-contain bg-white p-1 rounded-md" />
                      <div className="flex-1">
                        <h4 className="text-xs font-bold text-slate-700 line-clamp-1">{item.title}</h4>
                        <p className="text-xs text-blue-600 font-black mt-0.5">${item.price}</p>

                        {/* 👑 Inline Counter Actions */}
                        <div className="flex items-center gap-2 mt-2">
                          <button onClick={() => updateQuantity(item.id, -1)} className="bg-white border w-5 h-5 rounded flex items-center justify-center text-xs font-bold shadow-sm hover:bg-gray-100">-</button>
                          <span className="text-xs font-bold text-slate-700">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="bg-white border w-5 h-5 rounded flex items-center justify-center text-xs font-bold shadow-sm hover:bg-gray-100">+</button>
                        </div>

                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Total Section */}
            <div className="border-t pt-4">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-bold text-slate-500">Estimated Total:</span>
                <span className="text-xl font-black text-blue-600">${totalPrice.toFixed(2)}</span>
              </div>
              <button
                disabled={cart.length === 0}
                onClick={() => alert("Proceeding to Checkout!")}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-colors text-sm shadow disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { path: '/', element: <CatalogPage /> },
      { path: '/product/:id', element: <ProductDetailPage /> }
    ]
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}