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
  if (score >= 75) return 'bg-[#FF5A00]/20 text-[#FFB347] border-[#FF5A00]/50';
  if (score >= 50) return 'bg-[#FF7A1A]/15 text-[#FF7A1A] border-[#FF7A1A]/40';
  return 'bg-neutral-800 text-neutral-300 border-neutral-600';
};
