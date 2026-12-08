export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

export const formatDateTime = (dateStr) => {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const getScoreBadgeClass = (score = 0) => {
  if (score >= 75) return 'bg-emerald-50 text-[#16A078] border-emerald-200';
  if (score >= 50) return 'bg-blue-50 text-[#2563EB] border-blue-200';
  return 'bg-amber-50 text-amber-700 border-amber-200';
};
