import { ShieldCheck, Sparkles, Cpu, UserCheck } from 'lucide-react';
import Tilt3DCard from './Tilt3DCard';

const Hero3DOrbital = () => (
  <Tilt3DCard maxTilt={6} className="w-full">
    <div className="glass-dark relative overflow-hidden rounded-3xl p-6 sm:p-8">
      {/* Ambient Orange Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 animate-pulse-glow rounded-full bg-[#FF5A00]/25 blur-3xl" />

      {/* Header Chip */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#FF5A00]/25 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#FFB347]">
            Neural Talent Core
          </p>
          <p className="mt-0.5 text-sm font-bold text-white">AI-Assisted Recruitment Engine</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5A00]/50 bg-[#FF5A00]/15 px-3 py-1 text-xs font-bold text-[#FFB347] shadow-[0_0_15px_rgba(255,90,0,0.35)]">
          <span className="h-2 w-2 animate-ping rounded-full bg-[#FF5A00]" />
          Human-Controlled
        </span>
      </div>

      {/* 3D Geometric Rotating Core Visual */}
      <div className="relative my-6 flex h-56 items-center justify-center sm:h-64">
        {/* Outer Orbit Ring */}
        <div className="absolute h-52 w-52 animate-orbit-slow rounded-full border border-dashed border-[#FF5A00]/40 sm:h-60 sm:w-60">
          <div className="absolute -top-2 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full bg-[#FF5A00] shadow-[0_0_16px_#FF5A00]">
            <Sparkles className="h-3 w-3 text-white" />
          </div>
          <div className="absolute -bottom-2 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full bg-[#FFB347] shadow-[0_0_16px_#FFB347]">
            <ShieldCheck className="h-3 w-3 text-[#111111]" />
          </div>
        </div>

        {/* Middle Tilted Ring */}
        <div className="absolute h-40 w-40 animate-orbit-slow-reverse rounded-full border border-[#FF7A1A]/50 shadow-[0_0_25px_rgba(255,90,0,0.2)] sm:h-44 sm:w-44">
          <div className="absolute left-0 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF7A1A] shadow-[0_0_12px_#FF7A1A]" />
        </div>

        {/* Central 3D Faceted Orange Polyhedron SVG */}
        <div className="relative z-10 flex h-28 w-28 animate-float-slow items-center justify-center">
          <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-[0_0_25px_rgba(255,90,0,0.65)]">
            <defs>
              <linearGradient id="crystalTop" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFB347" />
                <stop offset="100%" stopColor="#FF7A1A" />
              </linearGradient>
              <linearGradient id="crystalRight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF5A00" />
                <stop offset="100%" stopColor="#992B00" />
              </linearGradient>
              <linearGradient id="crystalLeft" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FF7A1A" />
                <stop offset="100%" stopColor="#CC4400" />
              </linearGradient>
            </defs>
            <polygon points="60,8 106,35 60,60 14,35" fill="url(#crystalTop)" stroke="#FFD18A" strokeWidth="1.2" />
            <polygon points="60,60 106,35 106,85 60,112" fill="url(#crystalRight)" stroke="#FF7A1A" strokeWidth="1.2" />
            <polygon points="60,60 14,35 14,85 60,112" fill="url(#crystalLeft)" stroke="#FFB347" strokeWidth="1.2" />
          </svg>
          <Cpu className="absolute h-7 w-7 text-white drop-shadow-md" />
        </div>

        {/* Floating Telemetry Chips */}
        <div className="absolute left-0 top-4 animate-float-slow rounded-xl border border-[#FF5A00]/35 bg-[#242424]/90 px-3 py-2 text-xs shadow-lg backdrop-blur-md">
          <p className="font-bold text-[#FFB347]">PII Anonymised</p>
          <p className="text-[10px] text-neutral-300">Bias-Free Evaluation</p>
        </div>

        <div className="absolute bottom-3 right-0 animate-float-reverse rounded-xl border border-[#FF5A00]/35 bg-[#242424]/90 px-3 py-2 text-xs shadow-lg backdrop-blur-md">
          <div className="flex items-center gap-1.5 font-bold text-[#FF7A1A]">
            <UserCheck className="h-3.5 w-3.5" /> Explainable Match
          </div>
          <p className="text-[10px] text-neutral-300">Prompt Injection Guard</p>
        </div>
      </div>

      {/* Bottom Governance Highlights */}
      <div className="relative z-10 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center text-[11px]">
        <div className="rounded-xl bg-[#242424]/80 p-2.5 ring-1 ring-[#FF5A00]/20">
          <p className="font-extrabold text-[#FFB347]">PDF / DOCX</p>
          <p className="text-neutral-400">Protected Storage</p>
        </div>
        <div className="rounded-xl bg-[#242424]/80 p-2.5 ring-1 ring-[#FF5A00]/20">
          <p className="font-extrabold text-[#FF7A1A]">5 Portals</p>
          <p className="text-neutral-400">Role-Isolated</p>
        </div>
        <div className="rounded-xl bg-[#242424]/80 p-2.5 ring-1 ring-[#FF5A00]/20">
          <p className="font-extrabold text-white">FR01–FR09</p>
          <p className="text-neutral-400">Full Audit Trail</p>
        </div>
      </div>
    </div>
  </Tilt3DCard>
);

export default Hero3DOrbital;
