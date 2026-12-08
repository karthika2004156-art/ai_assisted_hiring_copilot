import { Sparkles } from 'lucide-react';

const SurgeLogo = ({ darkText = false }) => (
  <div className="flex items-center gap-2.5">
    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] to-[#16A078] text-white shadow-sm">
      <Sparkles className="h-5 w-5" />
    </div>
    <div className="leading-tight">
      <span className={`block text-base font-extrabold tracking-tight ${darkText ? 'text-[#102B46]' : 'text-white'}`}>
        SURGE GLOBAL
      </span>
      <span className={`block text-[11px] font-medium ${darkText ? 'text-slate-500' : 'text-blue-200'}`}>
        AI Hiring Copilot
      </span>
    </div>
  </div>
);

export default SurgeLogo;
