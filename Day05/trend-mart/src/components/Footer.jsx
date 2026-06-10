 

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-24 py-8 px-6 text-center text-gray-400 text-xs">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="text-left">
          <h3 className="text-sm font-black text-blue-600 uppercase tracking-wider">TrendMart Inc.</h3>
          <p className="mt-1">Your ultimate destination for curated premium trends.</p>
        </div>
        <div className="flex gap-6 font-bold text-slate-600">
          <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Support Helpline</a>
        </div>
      </div>
      <p className="border-t pt-6 mt-6 text-[10px] text-gray-300">© 2026 TrendMart. Project review crafted for high-performance React learning paths.</p>
    </footer>
  );
}