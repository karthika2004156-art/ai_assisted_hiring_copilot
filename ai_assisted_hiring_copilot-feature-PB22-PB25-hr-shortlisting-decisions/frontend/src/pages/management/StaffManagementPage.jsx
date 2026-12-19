import { useEffect, useState } from 'react';
import { UserPlus, ShieldCheck, UserX, UserCheck, Search } from 'lucide-react';
import { authAPI } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/tables/DataTable';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import { ROLE_LABELS } from '../../utils/constants';

const STAFF_ROLES = ['HR', 'Interviewer', 'HiringManager', 'Management', 'Admin', 'Candidate'];

const StaffManagementPage = () => {
  const { user: currentUser } = useAuth();
  const { showToast } = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'HR',
    department: '',
    phone: ''
  });

  const loadUsers = () => {
    setLoading(true);
    authAPI
      .getUsers()
      .then((res) => setUsers(res.data?.data || []))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load staff directory.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await authAPI.createUser(form);
      showToast(`Staff account created for ${form.name} (${form.role})`);
      setForm({ name: '', email: '', password: '', role: 'HR', department: '', phone: '' });
      loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to provision staff user.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      await authAPI.updateUser(userId, { role: newRole });
      showToast('User role updated');
      loadUsers();
    } catch (err) {
      showToast(err.response?.data?.message || 'Unable to update role', 'error');
    }
  };

  const handleToggleActive = async (targetUser) => {
    try {
      await authAPI.updateUser(targetUser._id, { isActive: targetUser.isActive === false });
      showToast(targetUser.isActive === false ? 'Account activated' : 'Account deactivated');
      loadUsers();
    } catch (err) {
      showToast(err.response?.data?.message || 'Unable to update account status', 'error');
    }
  };

  const filtered = users.filter((u) => {
    if (roleFilter && u.role !== roleFilter) return false;
    if (
      search &&
      !u.name.toLowerCase().includes(search.toLowerCase()) &&
      !u.email.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const columns = [
    {
      key: 'name',
      header: 'User',
      render: (r) => (
        <div>
          <p className="font-semibold text-[#171717]">{r.name}</p>
          <p className="text-xs text-[#747474]">{r.email}</p>
        </div>
      )
    },
    { key: 'department', header: 'Department', render: (r) => r.department || 'â€”' },
    {
      key: 'role',
      header: 'Role',
      render: (r) => (
        <select
          className="rounded-lg border border-[#E4E4E4] bg-[#FAFAFA] px-2.5 py-1 text-xs font-semibold text-[#171717] focus:border-[#E91D27] focus:outline-none"
          value={r.role}
          disabled={r._id === currentUser?.id || r._id === currentUser?._id}
          onChange={(e) => handleRoleChange(r._id, e.target.value)}
        >
          {STAFF_ROLES.map((role) => (
            <option key={role} value={role}>
              {ROLE_LABELS[role] || role}
            </option>
          ))}
        </select>
      )
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) =>
        r.isActive === false ? (
          <span className="inline-flex rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700">
            Inactive
          </span>
        ) : (
          <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-[#059669]">
            Active
          </span>
        )
    },
    {
      key: 'actions',
      header: 'Access Control',
      render: (r) => {
        const isSelf = r._id === currentUser?.id || r._id === currentUser?._id;
        return (
          <button
            disabled={isSelf}
            onClick={() => handleToggleActive(r)}
            className={`inline-flex items-center gap-1 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${
              r.isActive === false ? 'text-[#059669] hover:underline' : 'text-rose-600 hover:underline'
            }`}
          >
            {r.isActive === false ? (
              <>
                <UserCheck className="h-3.5 w-3.5" /> Activate
              </>
            ) : (
              <>
                <UserX className="h-3.5 w-3.5" /> Deactivate
              </>
            )}
          </button>
        );
      }
    }
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Staff & User Provisioning"
        subtitle="Create and manage internal staff accounts (HR, Interviewer, Hiring Manager, Management, Admin)."
      />

      <ErrorAlert message={error} />

      <form onSubmit={handleCreate} className="card space-y-4 p-6">
        <div className="flex items-center gap-2 border-b border-[#E4E4E4] pb-3">
          <UserPlus className="h-4 w-4 text-[#E91D27]" />
          <h2 className="text-base font-bold text-[#171717]">Provision New Internal Staff Member</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Full Name *</label>
            <input
              required
              className="input-field"
              placeholder="e.g., Dilshan Perera"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Corporate Email *</label>
            <input
              type="email"
              required
              className="input-field"
              placeholder="dilshan@surgeglobal.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Temporary Password (min 6 chars) *</label>
            <input
              type="password"
              minLength={6}
              required
              className="input-field"
              placeholder="Set initial password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Assigned Role *</label>
            <select
              className="input-field"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              {STAFF_ROLES.filter((r) => r !== 'Candidate').map((role) => (
                <option key={role} value={role}>
                  {ROLE_LABELS[role] || role}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Department</label>
            <input
              className="input-field"
              placeholder="e.g., Engineering / People & Talent"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Phone</label>
            <input
              className="input-field"
              placeholder="+94 77 123 4567"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="inline-flex items-center gap-1.5 text-xs text-[#747474]">
            <ShieldCheck className="h-4 w-4 text-[#059669]" /> Audited in security logs upon creation.
          </span>
          <button type="submit" disabled={submitting} className="btn-primary">
            <UserPlus className="h-4 w-4" /> {submitting ? 'Creating...' : 'Create Staff Account'}
          </button>
        </div>
      </form>

      <div className="card grid gap-3 p-4 sm:grid-cols-3">
        <div className="relative sm:col-span-2">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#A2A2A2]" />
          <input
            className="input-field pl-10"
            placeholder="Search staff by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="input-field" value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
          <option value="">All Roles</option>
          {STAFF_ROLES.map((r) => (
            <option key={r} value={r}>
              {ROLE_LABELS[r] || r}
            </option>
          ))}
        </select>
      </div>

      {loading ? <LoadingSpinner /> : <DataTable columns={columns} data={filtered} emptyTitle="No users match your filter" />}
    </div>
  );
};

export default StaffManagementPage;
