import { AlertTriangle } from 'lucide-react';

const ErrorAlert = ({ message }) => {
  if (!message) return null;
  return (
    <div className="flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-950/50 px-4 py-3 text-sm text-rose-200 backdrop-blur-md">
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
      <span>{message}</span>
    </div>
  );
};

export default ErrorAlert;
