const SurgeLogo = () => (
  <div className="group flex items-center gap-3">
    <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF5A00]/50 bg-gradient-to-br from-[#242424] to-[#111111] shadow-[0_0_20px_-4px_rgba(255,90,0,0.6),inset_0_1px_0_rgba(255,179,71,0.35)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
      <svg viewBox="0 0 36 36" className="h-6 w-6">
        <polygon points="18,3 31,10.5 18,18 5,10.5" fill="#FFB347" />
        <polygon points="18,18 31,10.5 31,25.5 18,33" fill="#FF5A00" />
        <polygon points="18,18 5,10.5 5,25.5 18,33" fill="#FF7A1A" />
      </svg>
    </div>
    <div className="leading-tight">
      <span className="block text-base font-extrabold tracking-tight text-white">SURGE GLOBAL</span>
      <span className="block text-[11px] font-semibold tracking-wider text-[#FF7A1A]">AI Hiring Copilot</span>
    </div>
  </div>
);

export default SurgeLogo;
