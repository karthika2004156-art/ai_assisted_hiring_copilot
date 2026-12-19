const PageHeader = ({ title, subtitle, actions }) => (
  <div className="card mb-7 flex flex-col gap-4 border-[#FF5A00]/25 bg-[#1B1B1B]/85 p-5 sm:flex-row sm:items-center sm:justify-between">
    <div className="flex items-start gap-3.5">
      <div className="mt-1 hidden h-8 w-1.5 rounded-full bg-gradient-to-b from-[#FF5A00] via-[#FF7A1A] to-[#FFB347] shadow-[0_0_12px_#FF5A00] sm:block" />
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-white">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-neutral-400">{subtitle}</p>}
      </div>
    </div>
    {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
  </div>
);

export default PageHeader;
