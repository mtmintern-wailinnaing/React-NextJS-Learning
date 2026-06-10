// src/components/Navbar.jsx
 
import { Link } from 'react-router-dom';

export default function Navbar({ cartCount, onCartOpen }) {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 px-6 py-4 shadow-sm">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-black tracking-wider text-blue-600 uppercase">
          Trend<span className="text-slate-800">Mart</span>
        </Link>
        {/* Interactive Shopping Cart Icon Button */}
        <button 
          onClick={onCartOpen}
          className="relative bg-slate-100 hover:bg-slate-200 text-slate-800 p-2.5 rounded-xl transition-colors flex items-center gap-2 font-bold text-xs"
        >
          🛒 Cart Basket
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-blue-600 text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black border-2 border-white scale-110 animate-bounce">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}