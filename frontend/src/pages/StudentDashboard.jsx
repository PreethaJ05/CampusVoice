import { useEffect, useState } from 'react';
import api from '../services/api';
import DashboardCard from '../components/DashboardCard';
import LoadingSpinner from '../components/LoadingSpinner';

const StudentDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const response = await api.get('/complaints/dashboard');
      setStats(response.data.data);
      const recentResponse = await api.get('/complaints/mine');
      setRecent(recentResponse.data.data.slice(0, 4));
      setLoading(false);
    };
    loadData();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-3">
        <DashboardCard title="Total Complaints" value={stats.total} icon="📋" />
        <DashboardCard title="Pending" value={stats.pending} icon="⏳" />
        <DashboardCard title="Under Review" value={stats.underReview} icon="🔍" />
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <DashboardCard title="Resolved" value={stats.resolved} icon="✅" />
        <DashboardCard title="Rejected" value={stats.rejected} icon="❌" />
      </div>
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">Recent Activity</h2>
          <p className="text-sm text-slate-500">Latest complaints you submitted</p>
        </div>
        <div className="mt-6 space-y-3">
          {recent.length === 0 ? (
            <p className="text-slate-600">No complaints submitted yet. Start with a new complaint.</p>
          ) : (
            recent.map((complaint) => (
              <div key={complaint._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-slate-900">{complaint.title}</h3>
                    <p className="text-sm text-slate-600">{complaint.category} • {complaint.priority}</p>
                  </div>
                  <span className="rounded-full bg-slate-200 px-3 py-1 text-xs uppercase tracking-[0.15em] text-slate-700">{complaint.status}</span>
                </div>
                <p className="mt-3 text-sm text-slate-600 line-clamp-2">{complaint.description}</p>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default StudentDashboard;
