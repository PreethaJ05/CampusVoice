import { useEffect, useState } from 'react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadNotifications = async () => {
    const response = await api.get('/notifications');
    setNotifications(response.data.data);
    setLoading(false);
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const markRead = async (id) => {
    await api.put(`/notifications/${id}/read`);
    loadNotifications();
  };

  const markAll = async () => {
    await api.put('/notifications/read-all');
    loadNotifications();
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Notifications</h1>
          <p className="mt-1 text-slate-600">Stay updated when your complaint status changes or an admin responds.</p>
        </div>
        <button onClick={markAll} className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700 hover:bg-slate-200">Mark all read</button>
      </div>
      {notifications.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-slate-600 shadow-sm">You have no notifications yet.</div>
      ) : (
        <div className="space-y-4">
          {notifications.map((notification) => (
            <div key={notification._id} className={`rounded-3xl border p-5 shadow-sm ${notification.isRead ? 'border-slate-200 bg-slate-50' : 'border-sky-300 bg-sky-50'}`}>
              <div className="flex items-center justify-between gap-4">
                <p className="text-slate-700">{notification.message}</p>
                {!notification.isRead && (
                  <button onClick={() => markRead(notification._id)} className="rounded-full bg-slate-200 px-3 py-1 text-xs uppercase tracking-[0.18em] text-slate-700">Mark read</button>
                )}
              </div>
              <p className="mt-2 text-xs text-slate-500">{new Date(notification.createdAt).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;
