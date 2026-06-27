import { useEffect, useState } from 'react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { Link } from 'react-router-dom';

const MyComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const response = await api.get('/complaints/mine');
      setComplaints(response.data.data);
      setLoading(false);
    };
    load();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">My Complaints</h1>
        <p className="mt-2 text-slate-600">Track your submissions and follow progress from submission through resolution.</p>
      </div>
      {complaints.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-slate-600 shadow-sm">No complaints submitted yet. Create your first complaint to get started.</div>
      ) : (
        <div className="grid gap-6">
          {complaints.map((complaint) => (
            <Link key={complaint._id} to={`/complaints/${complaint._id}`} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">{complaint.title}</h2>
                  <p className="mt-2 text-sm text-slate-600">{complaint.category} • {complaint.priority}</p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{complaint.status}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyComplaints;
