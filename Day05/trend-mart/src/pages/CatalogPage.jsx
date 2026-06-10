
import  { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../services/api';
import SkeletonCard from '../components/SkeletonCard';
import HighlightedText from '../components/HighLightedText';

 

export default function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState(''); // 🔍 Search State
  const [currentSlide, setCurrentSlide] = useState(0); // 🎚️ Slider State

  const [productsLoading, setProductsLoading] = useState(true);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

 

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await productService.getCategories();
        setCategories(data);
      } catch (e) { console.error(e.message); }
      finally { setCategoriesLoading(false); }
    };
    loadCategories();
  }, []);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setProductsLoading(true);
        const data = await productService.getProducts(activeCategory);
        setProducts(data);
      } catch (e) { console.error(e.message); }
      finally { setProductsLoading(false); }
    };
    loadProducts();
  }, [activeCategory]);
  
  const filteredProducts = products.filter(product => 
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  //  pull sliderProducts
const sliderProducts = products.slice(0, 3);

// dynamic styling
const BG_GRADIENTS = [
  "from-blue-600 to-indigo-800",
  "from-purple-600 to-pink-700",
  "from-emerald-600 to-teal-800"
];

  return (
    <div className="max-w-6xl mx-auto px-6 mt-6">
 
    <div className="relative h-64 md:h-96 w-full overflow-hidden rounded-3xl mb-10 shadow-lg bg-slate-900">
      {productsLoading ? (
        // Loading placeholder skeleton state for the slider area
        <div className="w-full h-full bg-slate-800 animate-pulse flex items-center justify-center text-white/50 text-xs">
           <span className="w-4 h-4 mr-3 inline-block bg-transparent border-3 border-red-400 animate-spin"></span> Syncing Live Promo Banners...
        </div>
      ) : sliderProducts.length === 0 ? (
        <div className="w-full h-full flex items-center justify-center text-white/50 text-xs">No active promos.</div>
      ) : (
        sliderProducts.map((product, index) => (
          <div
            key={product.id}
            className={`absolute inset-0 w-full h-full text-white grid grid-cols-1 md:grid-cols-2 items-center px-8 md:px-16 transition-all duration-2000 bg-linear-to-r ${
              BG_GRADIENTS[index % BG_GRADIENTS.length]
            } ${
              index === currentSlide ? "opacity-100 z-10 scale-100" : "opacity-0 z-0  scale-98 pointer-events-none"
            }`}
          >
            
            <div className="order-2  flex  md:order-1  flex-col justify-center items-start py-4">
              <span className="text-[10px] md:text-xs font-black uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full mb-3 backdrop-blur-sm">
                🔥 Hot Deal: {product.category}
              </span>
              <h2 className="text-xl md:text-4xl font-black mb-2 leading-tight line-clamp-2">
                {product.title}
              </h2>
              <p className="text-lg md:text-2xl font-black text-yellow-300 mb-4 md:mb-6">
                Now Only ${product.price}
              </p>
 
              <Link 
                to={`/product/${product.id}`}
                className="bg-white text-slate-900 hover:bg-slate-100 font-extrabold px-6 py-3 rounded-xl text-xs md:text-sm uppercase tracking-wider transition-all shadow-md transform hover:-translate-y-0.5"
              >
                Buy Now  
              </Link>
            </div>
 
            <div className="order-1 md:order-2  h-32 md:h-72 w-full flex items-center justify-center p-2 relative">
              <div className="absolute inset-0 bg-white/10 rounded-2xl blur-xl transform scale-75"></div>
              <img 
                src={product.image} 
                alt={product.title} 
                className="max-h-full max-w-full object-contain rounded-2xl drop-shadow-2xl transition-transform duration-700 hover:scale-105"
              />
            </div>

          </div>
        ))
      )}
 
      {!productsLoading && sliderProducts.length > 0 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {sliderProducts.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${idx === currentSlide ? "w-8 bg-blue-500" : "w-2 bg-blue-50"}`}
            />
          ))}
        </div>
      )}
    </div>

      {/*   FILTER & SEARCH BAR SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar order-2 md:order-1">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase transition-all whitespace-nowrap ${
              activeCategory === 'all' ? 'bg-blue-600 text-white shadow-md' : 'bg-white border text-gray-600 hover:bg-gray-50'
            }`}
          >
            All Products
          </button>
          {!categoriesLoading && categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase transition-all whitespace-nowrap ${
                activeCategory === cat ? 'bg-blue-600 text-white shadow-md' : 'bg-white border text-gray-600 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Real-time Search Input */}
        <div className="relative order-1 md:order-2 w-full md:w-72">
          <input
            type="text"
            placeholder="Search items by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-gray-200 pl-10 pr-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all shadow-sm"
          />
          <span className="absolute left-3.5 top-3.5 text-gray-400 text-xs">🔍</span>
        </div>
      </div>

      {/*   PRODUCT GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {productsLoading ? (
          Array.from({ length: 6 }).map((_, idx) => <SkeletonCard key={idx} />)
        ) : filteredProducts.length === 0 ? (
          <div className="col-span-full text-center py-20 text-gray-400 font-bold">No products match your search.</div>
        ) : (
          filteredProducts.map((product) => (
            <Link 
              to={`/product/${product.id}`} 
              key={product.id} 
              className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between h-80 group"
            >
              <div className="h-40 flex items-center justify-center p-2 mb-4 bg-slate-50 rounded-xl overflow-hidden">
                <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-700 line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">
                   <HighlightedText text={product.title} search={searchQuery} />
                </h3>
                <div className="flex justify-between items-center pt-2 border-t border-dashed">
                  <span className="text-base font-black text-blue-600">${product.price}</span>
                  <span className="text-[10px] uppercase font-bold px-2 py-1 rounded bg-slate-100 text-slate-500">View</span>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>

      {/*  CONTACT FORM SECTION */}
      <section id="contact-section" className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm mt-20 max-w-2xl mx-auto">
        <div className="text-center mb-6">
          <h2 className="text-xl font-black text-slate-800 uppercase tracking-wide">Get In Touch</h2>
          <p className="text-xs text-gray-400 mt-1">Have questions about your order? Drop us a message.</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); alert("Message sent successfully!"); }} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input type="text" placeholder="Full Name" required className="w-full bg-slate-50 border border-gray-100 px-4 py-3 rounded-xl text-xs focus:outline-none focus:border-blue-500" />
            <input type="email" placeholder="Email Address" required className="w-full bg-slate-50 border border-gray-100 px-4 py-3 rounded-xl text-xs focus:outline-none focus:border-blue-500" />
          </div>
          <textarea rows="4" placeholder="Your Message Here..." required className="w-full bg-slate-50 border border-gray-100 px-4 py-3 rounded-xl text-xs focus:outline-none focus:border-blue-500 resize-none"></textarea>
          <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-colors shadow">Send Message</button>
        </form>
      </section>

    </div>
  );
}