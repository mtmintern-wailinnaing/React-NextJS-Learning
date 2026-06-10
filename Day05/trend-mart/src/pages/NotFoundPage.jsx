 
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
 
      <div className="relative mb-6">
        <h1 className="text-9xl font-black text-slate-200 select-none tracking-widest">
          404
        </h1>
        <span className="absolute inset-0 flex items-center justify-center text-2xl font-black text-blue-600 uppercase tracking-wider mt-4">
          Oops! Lost Space
        </span>
      </div>

 
      <h2 className="text-xl font-bold text-slate-800 mb-2">
        Page Not Found .....
      </h2>
      <p className="text-xs text-gray-400 max-w-sm mb-8 leading-relaxed">
        The URL route you are trying to inspect does not exist in TrendMart's active layout mapping directories.
      </p>
 
      <Link
        to="/"
        className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md shadow-blue-100 hover:-translate-y-0.5"
      >
        ← Back To Homepage
      </Link>
    </div>
  );
}