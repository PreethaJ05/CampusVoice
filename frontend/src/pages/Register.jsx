import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', department: '', rollNumber: '' });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="container mx-auto px-4 py-10 lg:px-0">
      <div className="mx-auto max-w-2xl rounded-[2rem] bg-white p-10 shadow-xl">
        <h1 className="text-3xl font-semibold text-slate-900">Register for CampusVoice</h1>
        <p className="mt-3 text-slate-600">Create your student account to submit complaints and monitor resolution progress.</p>
        <form onSubmit={handleSubmit} className="mt-8 grid gap-6">
          {error && <div className="rounded-2xl bg-rose-100 p-4 text-sm text-rose-700">{error}</div>}
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              Name
              <input name="name" value={form.name} onChange={handleChange} className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3" required />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Department
              <input name="department" value={form.department} onChange={handleChange} className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3" required />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              Email
              <input name="email" type="email" value={form.email} onChange={handleChange} className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3" required />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Roll Number
              <input name="rollNumber" value={form.rollNumber} onChange={handleChange} className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3" required />
            </label>
          </div>
          <label className="block text-sm font-medium text-slate-700">
            Password
            <input name="password" type="password" value={form.password} onChange={handleChange} className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3" required />
          </label>
          <button type="submit" className="rounded-3xl bg-sky-600 px-5 py-3 text-white hover:bg-sky-700">Register</button>
        </form>
        <p className="mt-6 text-sm text-slate-600">Already have an account? <Link to="/login" className="text-sky-600 hover:underline">Login here</Link>.</p>
      </div>
    </div>
  );
};

export default Register;
