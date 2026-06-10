 
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ cartCount, onCartOpen }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();  
 
  const getLinkClass = (path) => {
    const baseClass = "text-xs font-bold uppercase tracking-wider transition-colors";
    return location.pathname === path
      ? `${baseClass} text-blue-600`
      : `${baseClass} text-slate-600 hover:text-blue-600`;
  };
 
  const handleContactClick = (e) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
     
    const contactSection = document.getElementById('contact-section');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    } else { 
      window.location.href = '/#contact-section';
    }
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b  border-gray-100 sticky top-0 z-50 px-6 py-4 shadow-sm">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        
        {/* LEFT LOGO */}
        <Link to="/" className="text-2xl font-black tracking-wider text-blue-600 uppercase">
          Trend<span className="text-slate-800">Mart</span>
        </Link>
 
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className={getLinkClass('/')}>Home</Link>
          <Link to="/shop" className={getLinkClass('/shop')}>Shop All</Link>
          <Link to="/login" className={getLinkClass('/login')}>Login</Link>
          <Link to="/register" className={getLinkClass('/register')}>Register</Link>
          <a href="#contact-section" onClick={handleContactClick} className={getLinkClass('#contact-section')}>
            Contact Us
          </a>
        </div>
 
        <div className="flex items-center gap-3"> 
          <button 
            onClick={onCartOpen}
            className="relative bg-slate-50 hover:bg-slate-100 text-slate-800 p-2.5 rounded-xl transition-all flex items-center gap-2 font-bold text-xs border border-gray-100 shadow-sm"
          >
             <span className="hidden sm:inline"> &#128722; Cart Basket</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black border-2 border-white scale-110 animate-bounce">
                {cartCount}
              </span>
            )}
          </button>
 
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-slate-600 hover:bg-slate-50 rounded-xl border border-gray-100"
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
 
      {isMobileMenuOpen && (
        <div className="md:hidden mt-4 pt-4 border-t border-gray-100 flex flex-col gap-4 animate-slide-in">
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className={getLinkClass('/')}>Home</Link>
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className={getLinkClass('/shop')}>Shop All</Link>
          <a href="#contact-section" onClick={handleContactClick} className={getLinkClass('#contact-section')}>Contact Us</a>
        </div>
      )}
    </nav>
  );
}