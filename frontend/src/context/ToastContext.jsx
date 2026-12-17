import { createContext, useCallback, useState } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'success') => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => removeToast(id), 4500);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-5 right-5 z-50 flex max-w-sm flex-col gap-2">
        {toasts.map((t) => {
          const styles =
            t.type === 'error'
              ? 'border-rose-500/40 bg-[#1F1215]/95 text-rose-200 shadow-[0_10px_30px_-5px_rgba(244,63,94,0.35)]'
              : t.type === 'info'
              ? 'border-[#FFB347]/40 bg-[#242424]/95 text-[#FFB347] shadow-[0_10px_30px_-5px_rgba(255,179,71,0.3)]'
              : 'border-[#FF5A00]/50 bg-[#1E1E1E]/95 text-white shadow-[0_10px_30px_-5px_rgba(255,90,0,0.4)]';
          const Icon = t.type === 'error' ? AlertCircle : t.type === 'info' ? Info : CheckCircle2;
          return (
            <div
              key={t.id}
              className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm font-medium backdrop-blur-xl ${styles}`}
            >
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7A1A]" />
              <span className="flex-1">{t.message}</span>
              <button onClick={() => removeToast(t.id)} className="opacity-70 hover:opacity-100">
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};
