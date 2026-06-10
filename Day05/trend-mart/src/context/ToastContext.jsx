import   { createContext,  useState, useCallback } from 'react';

const ToastContext = createContext(undefined);

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
 
  const showToast = useCallback((message, type = 'success', duration = 4000) => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, duration);
  }, []);

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  // Helper styles mapping for alert states
  const getTypeStyles = (type) => {
    switch (type) {
      case 'success':
        return 'bg-emerald-600 text-white border-emerald-500 shadow-emerald-100';
      case 'error':
        return 'bg-rose-600 text-white border-rose-500 shadow-rose-100';
      case 'info':
      default:
        return 'bg-slate-900 text-white border-slate-800 shadow-slate-200';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'success': return '✓';
      case 'error': return '✕';
      case 'info': default: return 'ℹ';
    }
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* FLOATING TOAST PORTAL STACK CONTAINER */}
      <div className="fixed bottom-5 right-5 z-9999 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl border text-xs font-bold shadow-lg animate-slide-in transition-all ${getTypeStyles(toast.type)}`}
          >
            <div className="flex items-center gap-2.5">
              <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px]">
                {getTypeIcon(toast.type)}
              </span>
              <p className="leading-snug">{toast.message}</p>
            </div>
            <button 
              onClick={() => removeToast(toast.id)}
              className="text-white/60 hover:text-white font-normal transition-colors text-sm"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export {ToastContext};
export default ToastProvider;