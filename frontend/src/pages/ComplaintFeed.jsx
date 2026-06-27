import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import ComplaintCard from '../components/ComplaintCard';
import LoadingSpinner from '../components/LoadingSpinner';

const statuses = ['Pending', 'Under Review', 'In Progress', 'Resolved', 'Rejected'];
const priorities = ['Low', 'Medium', 'High'];
const categories = [
  'Academic Issues',
  'Hostel Issues',
  'Transport Issues',
  'Library Issues',
  'Canteen Issues',
  'Infrastructure Issues',
  'Electrical Problems',
  'Water Supply Problems',
  'Internet/Wi-Fi Issues',
  'Others'
];

const ComplaintFeed = () => {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [filters, setFilters] = useState({ search: '', category: '', status: '', priority: '', sort: 'latest' });
  const [loading, setLoading] = useState(true);
  const [upvoteLoading, setUpvoteLoading] = useState({});

  const fetchComplaints = async () => {
    setLoading(true);
    const params = Object.fromEntries(Object.entries(filters).filter(([_, value]) => value));
    const response = await api.get('/complaints/feed', { params });
    setComplaints(response.data.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchComplaints();
  }, [filters]);

  const handleUpvote = async (complaintId, currentlyUpvoted) => {
    if (!user) {
      return alert('Please log in to upvote complaints.');
    }

    setUpvoteLoading((prev) => ({ ...prev, [complaintId]: true }));
    setComplaints((prev) =>
      prev.map((item) =>
        item._id === complaintId
          ? {
              ...item,
              isUpvoted: !currentlyUpvoted,
              upvoteCount: currentlyUpvoted ? item.upvoteCount - 1 : item.upvoteCount + 1
            }
          : item
      )
    );

    try {
      const response = await api.post(`/complaints/${complaintId}/upvote`);
      setComplaints((prev) =>
        prev.map((item) =>
          item._id === complaintId
            ? {
                ...item,
                isUpvoted: response.data.data.isUpvoted,
                upvoteCount: response.data.data.upvotes
              }
            : item
        )
      );
    } catch (error) {
      fetchComplaints();
      console.error('Unable to update upvote', error);
    } finally {
      setUpvoteLoading((prev) => ({ ...prev, [complaintId]: false }));
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Complaint Feed</h1>
        <p className="mt-2 text-slate-600">Search issues across campus and identify the most upvoted problems.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          <input
            type="search"
            placeholder="Search complaints"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3"
          />
          <select
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            className="rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3"
          >
            <option value="">All Categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3"
          >
            <option value="">All Statuses</option>
            {statuses.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <select
            value={filters.priority}
            onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
            className="rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3"
          >
            <option value="">All Priorities</option>
            {priorities.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-600">
          <span>Sort by:</span>
          <button
            type="button"
            onClick={() => setFilters({ ...filters, sort: 'latest' })}
            className="rounded-full border border-slate-300 px-4 py-2 hover:bg-slate-100"
          >
            Newest First
          </button>
          <button
            type="button"
            onClick={() => setFilters({ ...filters, sort: 'oldest' })}
            className="rounded-full border border-slate-300 px-4 py-2 hover:bg-slate-100"
          >
            Oldest First
          </button>
          <button
            type="button"
            onClick={() => setFilters({ ...filters, sort: 'mostUpvoted' })}
            className="rounded-full border border-slate-300 px-4 py-2 hover:bg-slate-100"
          >
            Most Upvoted
          </button>
        </div>
      </section>
      {loading ? (
        <LoadingSpinner />
      ) : complaints.length === 0 ? (
        <p className="rounded-3xl border border-slate-200 bg-white p-8 text-slate-600 shadow-sm">No complaints match your filter criteria.</p>
      ) : (
        <div className="grid gap-6">
          {complaints.map((complaint) => (
            <ComplaintCard
              key={complaint._id}
              complaint={complaint}
              disabled={upvoteLoading[complaint._id]}
              onUpvote={() => handleUpvote(complaint._id, complaint.isUpvoted)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ComplaintFeed;
