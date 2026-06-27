import { useEffect, useState } from 'react';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Tooltip, Legend } from 'chart.js';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Tooltip, Legend);

const Analytics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const response = await api.get('/admin/analytics');
      setData(response.data.data);
      setLoading(false);
    };
    fetch();
  }, []);

  if (loading) return <LoadingSpinner />;

  const categoryChart = {
    labels: data.categoryStats.map((item) => item._id),
    datasets: [{ label: 'Complaints', data: data.categoryStats.map((item) => item.count), backgroundColor: '#38bdf8' }]
  };

  const priorityChart = {
    labels: data.priorityStats.map((item) => item._id),
    datasets: [{ label: 'Complaints', data: data.priorityStats.map((item) => item.count), backgroundColor: '#818cf8' }]
  };

  const monthlyChart = {
    labels: data.monthlyTrends.map((item) => `${item._id.month}/${item._id.year}`),
    datasets: [{ label: 'Reported complaints', data: data.monthlyTrends.map((item) => item.count), borderColor: '#0ea5e9', backgroundColor: 'rgba(14, 165, 233, 0.25)' }]
  };

  const statusChart = {
    labels: ['Pending', 'Under Review', 'In Progress', 'Resolved', 'Rejected'],
    datasets: [{ data: [data.pending, data.underReview, data.inProgress, data.resolved, data.rejected], backgroundColor: ['#f59e0b', '#3b82f6', '#0ea5e9', '#10b981', '#ef4444'] }]
  };

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Analytics Dashboard</h1>
        <p className="mt-2 text-slate-600">Visualize complaint trends, categories, and priority distribution across campus.</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Complaints by Category</h2>
          <div className="mt-6"><Bar data={categoryChart} /></div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Complaints by Priority</h2>
          <div className="mt-6"><Doughnut data={priorityChart} /></div>
        </div>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Monthly Complaint Trends</h2>
          <div className="mt-6"><Line data={monthlyChart} /></div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Status Distribution</h2>
          <div className="mt-6"><Doughnut data={statusChart} /></div>
        </div>
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Most Upvoted Complaints</h2>
        <div className="mt-6 space-y-4">
          {data.topUpvoted.map((item) => (
            <div key={item._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">{item.title}</p>
              <p className="mt-2 text-sm text-slate-600">Status: {item.status} • Upvotes: {item.upvotes.length}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
