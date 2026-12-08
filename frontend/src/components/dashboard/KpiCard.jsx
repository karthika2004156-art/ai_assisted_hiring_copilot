const KpiCard = ({ title, value, subtitle, icon: Icon, accent = 'blue' }) => {
  const accentMap = {
    blue: 'bg-blue-50 text-[#2563EB]',
    green: 'bg-emerald-50 text-[#16A078]',
    navy: 'bg-slate-100 text-[#102B46]',
    amber: 'bg-amber-50 text-amber-600',
    rose: 'bg-rose-50 text-rose-600'
  };

  return (
    <div className="card p-5 transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-bold text-[#102B46]">{value ?? 0}</p>
          {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
        </div>
        {Icon && (
          <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${accentMap[accent] || accentMap.blue}`}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </div>
  );
};

export default KpiCard;
