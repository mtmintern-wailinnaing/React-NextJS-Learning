// src/pages/CatalogPage.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../services/api'; 
import SkeletonCard from '../components/SkeletonCard';

export default function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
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
  }, [activeCategory]); // live viewing activeCategory 

  return (
    <div className="max-w-6xl mx-auto px-6 mt-10">
      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-8">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-5 py-2 rounded-xl text-xs font-bold uppercase transition-all whitespace-nowrap ${
            activeCategory === 'all' ? 'bg-blue-600 text-white' : 'bg-white border text-gray-600'
          }`}
        >
          All
        </button>
        {!categoriesLoading && categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-xl text-xs font-bold uppercase transition-all whitespace-nowrap ${
              activeCategory === cat ? 'bg-blue-600 text-white' : 'bg-white border text-gray-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {productsLoading ? ( 
          Array.from({ length: 3 }).map((_, idx) => <SkeletonCard key={idx} />)
        ) : (
          products.map((product) => (
            // 👑 Dynamic Link: Navigates to /product/ID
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
                  {product.title}
                </h3>
                <div className="flex justify-between items-center pt-2 border-t border-dashed">
                  <span className="text-base font-black text-blue-600">${product.price}</span>
                  <span className="text-[10px] uppercase font-bold px-2 py-1 rounded bg-slate-100 text-slate-500">View Details</span>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}