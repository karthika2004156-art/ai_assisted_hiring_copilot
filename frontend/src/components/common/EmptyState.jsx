import { Inbox } from 'lucide-react';

const EmptyState = ({ title = 'No records found', description = 'There is nothing to display here yet.', action }) => (
  <div className="card flex flex-col items-center justify-center border-dashed border-[#FF5A00]/30 px-6 py-14 text-center">
    <div className="flex h-14 w-14 animate-float-slow items-center justify-center rounded-2xl border border-[#FF5A00]/40 bg-gradient-to-br from-[#242424] to-[#141414] text-[#FF7A1A] shadow-[0_0_25px_-5px_rgba(255,90,0,0.45)]">
      <Inbox className="h-6 w-6" />
    </div>
    <h3 className="mt-4 text-base font-bold text-white">{title}</h3>
    <p className="mt-1 max-w-md text-sm text-neutral-400">{description}</p>
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export default EmptyState;
