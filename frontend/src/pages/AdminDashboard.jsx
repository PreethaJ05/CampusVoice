import { useEffect, useState } from 'react';
import api from '../services/api';
import DashboardCard from '../components/DashboardCard';
import LoadingSpinner from '../components/LoadingSpinner';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const response = await api.get('/admin/analytics');
      setStats(response.data.data);
      setLoading(false);
    };
    load();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-3">
        <DashboardCard title="Total Complaints" value={stats.totalComplaints} icon="📊" />
        <DashboardCard title="Total Students" value={stats.totalStudents} icon="🎓" />
        <DashboardCard title="Pending" value={stats.pending} icon="⏳" />
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <DashboardCard title="Under Review" value={stats.underReview} icon="🔍" />
        <DashboardCard title="In Progress" value={stats.inProgress} icon="🚧" />
        <DashboardCard title="Resolved" value={stats.resolved} icon="✅" />
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Quick Summary</h2>
        <p className="mt-3 text-slate-600">Use the admin menu to manage complaints, users, and review analytics dashboards.</p>
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Most Upvoted Complaints</h2>
        <p className="mt-3 text-slate-600">Top complaints by student support, sorted by upvote count.</p>
        <div className="mt-6 space-y-4">
          {stats.topUpvoted?.length > 0 ? (
            stats.topUpvoted.map((complaint) => (
              <div key={complaint._id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-slate-900">{complaint.title}</p>
                    <p className="text-sm text-slate-600">Status: {complaint.status}</p>
                  </div>
                  <div className="rounded-full bg-sky-600 px-3 py-1 text-sm font-medium text-white">
                    {complaint.upvoteCount} upvotes
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-slate-600">No upvoted complaints found yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
