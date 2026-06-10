
import  { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productService } from '../services/api';
import { useCart } from '../hooks/useCart';

export default function ProductDetailPage() {
  const { id } = useParams();
  const {addToCart} = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProductDetails = async () => {
      try {
        const data = await productService.getProductById(id);
        setProduct(data);
      } catch (e) { console.error(e.message); }
      finally { setLoading(false); }
    };
    loadProductDetails();
  }, [id]);

  if (loading) return <div className="text-center flex justify-center items-center mt-20 font-bold text-blue-600 animate-pulse"> <span className="w-4 h-4 mr-3 inline-block bg-transparent border-3 border-red-400 animate-spin"></span> Loading Product Details...</div>;
  if (!product)  return (
      <div className="max-w-6xl mx-auto px-6 mt-20 text-center">
        <h3 className="text-lg font-bold text-slate-700">Specification Payload Empty</h3>
        <p className="text-xs text-gray-400 mt-1 mb-6">The requested product entity could not be verified.</p>
        <Link to="/shop" className="text-xs font-bold text-blue-600 uppercase tracking-wider">
          ← Return To Archive
        </Link>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto px-6 mt-10">
        
      <Link to="/" className="text-sm text-blue-600 font-bold hover:underline">← Back to Catalog</Link>
      
      <div className="bg-white mt-4 p-8 rounded-3xl border border-gray-100 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex items-center justify-center p-4 bg-slate-50 rounded-2xl h-80">
          <img src={product.image} alt={product.title} className="max-h-full object-contain" />
        </div>
        <div className="flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">{product.category}</span>
            <h2 className="text-2xl font-extrabold text-slate-800 mt-2 mb-4 leading-tight">{product.title}</h2>
            <p className="text-sm text-slate-500 leading-relaxed">{product.description}</p>
          </div>
          <div className="pt-6 border-t mt-6 flex justify-between items-center">
            <span className="text-3xl font-black text-slate-900">${product.price}</span>
            {/* Click to add product to global state */}
            <button 
              onClick={() => addToCart(product)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl transition-colors shadow"
            >
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}