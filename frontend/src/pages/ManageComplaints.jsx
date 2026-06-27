import { useEffect, useState } from 'react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const statuses = ['Pending', 'Under Review', 'In Progress', 'Resolved', 'Rejected'];
const departments = ['Academic Department', 'Hostel Department', 'Transport Department', 'Library Department', 'Maintenance Department', 'IT Department'];

const ManageComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const loadComplaints = async () => {
    const params = {};
    if (search) params.search = search;
    const response = await api.get('/admin/complaints', { params });
    setComplaints(response.data.data);
    setLoading(false);
  };

  useEffect(() => {
    loadComplaints();
  }, [search]);

  const updateComplaint = async (id, updates) => {
    await api.put(`/admin/complaints/${id}`, updates);
    loadComplaints();
  };

  const deleteComplaint = async (id) => {
    await api.delete(`/admin/complaints/${id}`);
    loadComplaints();
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Manage Complaints</h1>
        <input placeholder="Search complaints" value={search} onChange={(e) => setSearch(e.target.value)} className="mt-4 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3" />
      </div>
      <div className="space-y-5">
        {complaints.map((complaint) => (
          <div key={complaint._id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">{complaint.title}</h2>
                <p className="mt-2 text-sm text-slate-600">{complaint.category} • {complaint.priority}</p>
                <p className="mt-3 text-sm text-slate-600">Submitted by {complaint.createdBy?.name || 'Student'} • {complaint.createdBy?.department}</p>
              </div>
              <button onClick={() => deleteComplaint(complaint._id)} className="rounded-full bg-rose-500 px-4 py-2 text-sm text-white hover:bg-rose-600">Delete</button>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <select value={complaint.status} onChange={(e) => updateComplaint(complaint._id, { status: e.target.value })} className="rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3">
                {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
              </select>
              <select value={complaint.assignedDepartment || 'Academic Department'} onChange={(e) => updateComplaint(complaint._id, { assignedDepartment: e.target.value })} className="rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3">
                {departments.map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
              <input type="text" placeholder="Add remarks" defaultValue={complaint.remarks} onBlur={(e) => updateComplaint(complaint._id, { remarks: e.target.value })} className="rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageComplaints;
