import { useEffect, useState } from 'react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    const response = await api.get('/admin/users');
    setUsers(response.data.data);
    setLoading(false);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const deleteUser = async (id) => {
    await api.delete(`/admin/users/${id}`);
    loadUsers();
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Manage Students</h1>
        <p className="mt-2 text-slate-600">View active student accounts and remove inappropriate users.</p>
      </div>
      <div className="space-y-5">
        {users.map((user) => (
          <div key={user._id} className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">{user.name}</h2>
              <p className="mt-2 text-sm text-slate-600">{user.email} • {user.department} • {user.rollNumber}</p>
            </div>
            <button onClick={() => deleteUser(user._id)} className="rounded-full bg-rose-500 px-4 py-2 text-sm text-white hover:bg-rose-600">Remove</button>
          </div>
        ))}
        {users.length === 0 && <p className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-slate-600">No student accounts found.</p>}
      </div>
    </div>
  );
};

export default ManageUsers;
