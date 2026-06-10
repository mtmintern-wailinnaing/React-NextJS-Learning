import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer'; 
import { useCart } from './hooks/useCart';

export default function App() {
  const { cart, isCartOpen, totalPrice, updateQuantity, closeCart, openCart, cartCount } = useCart();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-12 relative overflow-x-hidden">
      <Navbar cartCount={cartCount} onCartOpen={openCart} />

      <Outlet />
      
      <Footer />

      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={closeCart}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          ></div>
          <div className="w-full max-w-md bg-white h-full shadow-2xl p-6 flex flex-col justify-between relative z-10 animate-slide-in">
            <div>
              <div className="flex justify-between items-center pb-4 border-b">
                <h2 className="text-lg font-black uppercase text-slate-800">Your Cart Basket</h2>
                <button onClick={closeCart} className="text-gray-400 hover:text-slate-900 font-bold text-sm">✕ Close</button>
              </div>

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