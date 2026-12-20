import { useEffect, useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { notificationAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import { formatDateTime } from '../../utils/formatters';
import { useToast } from '../../hooks/useToast';

const NotificationsPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const load = () => {
    notificationAPI
      .list()
      .then((res) => setItems(res.data?.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleMarkRead = async (id) => {
    await notificationAPI.markRead(id);
    setItems((prev) => prev.map((n) => (n._id === id ? { ...n, isRead: true } : n)));
  };

  const handleMarkAll = async () => {
    await notificationAPI.markAllRead();
    setItems((prev) => prev.map((n) => ({ ...n, isRead: true })));
    showToast('All notifications marked as read');
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        subtitle="System alerts, interview invitations, and hiring updates."
        actions={
          items.some((i) => !i.isRead) && (
            <button onClick={handleMarkAll} className="btn-secondary">
              <CheckCheck className="h-4 w-4" /> Mark All Read
            </button>
          )
        }
      />

      {items.length === 0 ? (
        <EmptyState title="No notifications" description="You are all caught up." />
      ) : (
        <div className="space-y-3">
          {items.map((n) => (
            <div
              key={n._id}
              className={`card flex items-start justify-between gap-4 p-4 transition-all duration-200 hover:border-[#E91D27]/35 ${
                n.isRead ? 'opacity-75' : 'border-l-4 border-l-[#E91D27]'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 rounded-lg border border-[#E4E4E4] bg-[#FAFAFA] p-2 text-[#E91D27]">
                  <Bell className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#000000]">{n.title}</h3>
                  <p className="mt-1 text-sm text-[#747474]">{n.message}</p>
                  <p className="mt-1 text-xs text-[#A2A2A2]">{formatDateTime(n.createdAt)}</p>
                </div>
              </div>
              {!n.isRead && (
                <button onClick={() => handleMarkRead(n._id)} className="shrink-0 text-xs font-semibold text-[#E91D27] transition hover:text-[#000000]">
                  Mark Read
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;
