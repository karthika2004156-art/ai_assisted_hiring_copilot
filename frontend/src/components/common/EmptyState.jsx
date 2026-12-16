import { Inbox } from 'lucide-react';

const EmptyState = ({ title = 'No records found', description = 'There is nothing to display here yet.', action }) => (
  <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F4F6F9] text-[#102B46]">
      <Inbox className="h-6 w-6" />
    </div>
    <h3 className="mt-4 text-base font-semibold text-[#102B46]">{title}</h3>
    <p className="mt-1 max-w-md text-sm text-slate-500">{description}</p>
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export default EmptyState;
