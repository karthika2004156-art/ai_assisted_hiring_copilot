import Tilt3DCard from '../common/Tilt3DCard';

const KpiCard = ({ title, value, subtitle, icon: Icon, accent = 'orange' }) => {
  const accentMap = {
    blue: {
      icon: 'bg-gradient-to-br from-[#FF5A00] to-[#FF7A1A] text-white shadow-[0_0_22px_rgba(255,90,0,0.5)]',
      bar: 'from-[#FF5A00] via-[#FF7A1A] to-[#FFB347]',
      glow: 'bg-[#FF5A00]/20'
    },
    orange: {
      icon: 'bg-gradient-to-br from-[#FF5A00] to-[#FF7A1A] text-white shadow-[0_0_22px_rgba(255,90,0,0.5)]',
      bar: 'from-[#FF5A00] via-[#FF7A1A] to-[#FFB347]',
      glow: 'bg-[#FF5A00]/20'
    },
    green: {
      icon: 'bg-gradient-to-br from-[#FF7A1A] to-[#FFB347] text-[#111111] shadow-[0_0_22px_rgba(255,179,71,0.45)]',
      bar: 'from-[#FFB347] to-[#FF5A00]',
      glow: 'bg-[#FFB347]/20'
    },
    navy: {
      icon: 'bg-gradient-to-br from-[#2B2B2B] to-[#1A1A1A] text-[#FF7A1A] border border-[#FF5A00]/40 shadow-[0_0_20px_rgba(255,90,0,0.25)]',
      bar: 'from-[#FF5A00] to-[#FFB347]',
      glow: 'bg-[#FF5A00]/15'
    },
    amber: {
      icon: 'bg-gradient-to-br from-[#FFB347] to-[#FF7A1A] text-[#111111] shadow-[0_0_20px_rgba(255,179,71,0.45)]',
      bar: 'from-[#FFB347] to-[#FF5A00]',
      glow: 'bg-[#FFB347]/20'
    },
    rose: {
      icon: 'bg-gradient-to-br from-rose-500 to-[#FF5A00] text-white shadow-[0_0_22px_rgba(244,63,94,0.45)]',
      bar: 'from-rose-500 to-[#FF5A00]',
      glow: 'bg-rose-500/20'
    }
  };

  const styles = accentMap[accent] || accentMap.orange;

  return (
    <Tilt3DCard maxTilt={5}>
      <div className="card card-3d-hover group relative overflow-hidden p-5">
        <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${styles.bar}`} />
        <div className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl opacity-60 transition-opacity duration-300 group-hover:opacity-100 ${styles.glow}`} />
        <div className="relative flex items-start justify-between gap-3 pt-1">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">{title}</p>
            <p className="mt-2 text-3xl font-extrabold tracking-tight text-white">{value ?? 0}</p>
            {subtitle && <p className="mt-1.5 text-xs font-medium text-neutral-400">{subtitle}</p>}
          </div>
          {Icon && (
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${styles.icon}`}
            >
              <Icon className="h-5 w-5" />
            </div>
          )}
        </div>
      </div>
    </Tilt3DCard>
  );
};

export default KpiCard;
