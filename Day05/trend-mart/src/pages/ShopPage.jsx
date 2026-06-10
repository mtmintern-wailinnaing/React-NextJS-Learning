 
import   { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../services/api';
import SkeletonCard from '../components/SkeletonCard';

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
   
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;  

  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        setLoading(true); 
        const data = await productService.getAllProducts(); 
        setProducts(data);
      } catch (e) {
        console.error("Error loading shop archive:", e.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAllProducts();
  }, []);

 
  const indexOfLastItem = currentPage * itemsPerPage;  
  const indexOfFirstItem = indexOfLastItem - itemsPerPage; 
   
  const currentProducts = products.slice(indexOfFirstItem, indexOfLastItem);
 
  const totalPages = Math.ceil(products.length / itemsPerPage);
 
  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-6xl mx-auto px-6 mt-10">
 
      <div className="bg-slate-900 rounded-3xl p-8 text-white mb-10 shadow-sm">
        <h1 className="text-3xl font-black uppercase tracking-wide">Shop Full Catalog Archive</h1>
        <p className="text-xs text-slate-400 mt-2">Displaying segmented collection using real-time dataset slicing matrix.</p>
      </div>

 
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {loading ? (
          Array.from({ length: 3 }).map((_, idx) => <SkeletonCard key={idx} />)
        ) : (
          currentProducts.map((product) => (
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
                  <span className="text-[10px] uppercase font-bold px-2 py-1 rounded bg-slate-100 text-slate-500">Inspect</span>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
 
      {!loading && (
        <div className="flex justify-center items-center gap-2 mt-12">
 
          <button
            onClick={() => paginate(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 cursor-pointer text-xs font-bold bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm text-slate-700"
          >
            ← Prev
          </button>
 
          <div className="flex gap-1">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNum = idx + 1;
              return (
                <button
                  key={pageNum}
                  onClick={() => paginate(pageNum)}
                  className={`w-9 h-9 cursor-pointer rounded-xl text-xs font-black transition-all ${
                    currentPage === pageNum
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-200 scale-105'
                      : 'bg-white border border-gray-200 text-slate-600 hover:bg-gray-50'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>

 
          <button
            onClick={() => paginate(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 cursor-pointer py-2 text-xs font-bold bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm text-slate-700"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}