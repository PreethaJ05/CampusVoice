import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const ComplaintDetails = () => {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadComplaint = async () => {
      const response = await api.get(`/complaints/${id}`);
      setComplaint(response.data.data);
      setLoading(false);
    };
    loadComplaint();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!complaint) return <p className="text-slate-600">Complaint not found.</p>;

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">{complaint.title}</h1>
            <p className="mt-2 text-slate-600">{complaint.category} • {complaint.priority} priority</p>
          </div>
          <span className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">{complaint.status}</span>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-lg font-semibold text-slate-900">Complaint Details</h2>
            <p className="mt-4 text-slate-600 whitespace-pre-line">{complaint.description}</p>
          </article>
          <article className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-lg font-semibold text-slate-900">Status & Metadata</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <p><strong>Assigned Department:</strong> {complaint.assignedDepartment || 'Not assigned yet'}</p>
              <p><strong>Upvotes:</strong> {complaint.upvotes?.length || 0}</p>
              <p><strong>Submitted:</strong> {new Date(complaint.createdAt).toLocaleString()}</p>
              <p><strong>Submitted By:</strong> {complaint.isAnonymous ? 'Anonymous Student' : complaint.createdBy?.name}</p>
            </div>
          </article>
        </div>
        {complaint.imageUrl && (
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <img src={complaint.imageUrl} alt="Complaint" className="max-h-[420px] w-full rounded-3xl object-cover" />
          </div>
        )}
        {complaint.remarks && (
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-lg font-semibold text-slate-900">Admin Remarks</h2>
            <p className="mt-3 text-slate-600">{complaint.remarks}</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default ComplaintDetails;
