import { useEffect, useState } from 'react';
import { ShieldAlert, Search } from 'lucide-react';
import { reportAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/tables/DataTable';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import { formatDateTime } from '../../utils/formatters';

const AuditLogsPage = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    reportAPI
      .getAuditLogs()
      .then((res) => setLogs(res.data?.data || []))
      .catch((err) => setError(err.response?.data?.message || 'Unable to load audit logs.'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = logs.filter((l) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      (l.action || '').toLowerCase().includes(q) ||
      (l.entityType || '').toLowerCase().includes(q) ||
      (l.performedBy || '').toLowerCase().includes(q)
    );
  });

  const columns = [
    {
      key: 'action',
      header: 'Action',
      render: (r) => (
        <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-[#102B46]">
          <ShieldAlert className="h-3.5 w-3.5 text-[#2563EB]" /> {r.action}
        </span>
      )
    },
    { key: 'entityType', header: 'Entity' },
    { key: 'performedBy', header: 'Performed By', render: (r) => r.performedBy || 'System' },
    { key: 'userRole', header: 'Role', render: (r) => r.userRole || '—' },
    { key: 'createdAt', header: 'Timestamp', render: (r) => formatDateTime(r.createdAt) }
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Security & Audit Logs"
        subtitle="Immutable record of authentication, vacancy approvals, CV downloads, and hiring decisions."
      />
      <ErrorAlert message={error} />

      <div className="card p-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            className="input-field pl-10"
            placeholder="Filter by action, entity, or actor email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading ? <LoadingSpinner /> : <DataTable columns={columns} data={filtered} emptyTitle="No audit events recorded yet" />}
    </div>
  );
};

export default AuditLogsPage;
