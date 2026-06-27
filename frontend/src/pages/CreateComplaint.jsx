import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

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

const CreateComplaint = () => {
  const [form, setForm] = useState({ title: '', description: '', category: categories[0], priority: 'Medium', isAnonymous: false });
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const data = new FormData();
      data.append('title', form.title);
      data.append('description', form.description);
      data.append('category', form.category);
      data.append('priority', form.priority);
      data.append('isAnonymous', form.isAnonymous);
      if (image) data.append('image', image);
      await api.post('/complaints', data, { headers: { 'Content-Type': 'multipart/form-data' } });
      setSuccess('Complaint submitted successfully.');
      setTimeout(() => navigate('/my-complaints'), 1000);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not submit complaint.');
    }
    setLoading(false);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Submit a New Complaint</h1>
        <p className="mt-2 text-slate-600">Share the issue with the college administration and track progress from your dashboard.</p>
      </div>
      <form onSubmit={handleSubmit} className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        {error && <div className="rounded-2xl bg-rose-100 p-4 text-sm text-rose-700">{error}</div>}
        {success && <div className="rounded-2xl bg-emerald-100 p-4 text-sm text-emerald-700">{success}</div>}
        <label className="block text-sm font-medium text-slate-700">
          Title
          <input name="title" value={form.title} onChange={handleChange} className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3" required />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Description
          <textarea name="description" value={form.description} onChange={handleChange} rows="5" className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3" required />
        </label>
        <div className="grid gap-6 md:grid-cols-2">
          <label className="block text-sm font-medium text-slate-700">
            Category
            <select name="category" value={form.category} onChange={handleChange} className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3">
              {categories.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Priority
            <select name="priority" value={form.priority} onChange={handleChange} className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3">
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </label>
        </div>
        <label className="block text-sm font-medium text-slate-700">
          Upload Image (optional)
          <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} className="mt-2 w-full text-sm text-slate-700" />
        </label>
        <label className="inline-flex items-center gap-3 text-sm font-medium text-slate-700">
          <input type="checkbox" name="isAnonymous" checked={form.isAnonymous} onChange={handleChange} className="h-4 w-4 rounded border-slate-300 text-sky-600" />
          Submit anonymously
        </label>
        <button type="submit" className="w-full rounded-3xl bg-sky-600 px-5 py-3 text-white hover:bg-sky-700">Submit Complaint</button>
      </form>
    </div>
  );
};

export default CreateComplaint;
