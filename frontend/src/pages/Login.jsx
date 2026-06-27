import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="container mx-auto px-4 py-10 lg:px-0">
      <div className="mx-auto max-w-lg rounded-[2rem] bg-white p-10 shadow-xl">
        <h1 className="text-3xl font-semibold text-slate-900">Login to CampusVoice</h1>
        <p className="mt-3 text-slate-600">Access your dashboard, manage complaints, and track updates.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          {error && <div className="rounded-2xl bg-rose-100 p-4 text-sm text-rose-700">{error}</div>}
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3" required />
          </div>
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-700">Password</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3" required />
          </div>
          <button type="submit" className="w-full rounded-3xl bg-sky-600 px-5 py-3 text-white hover:bg-sky-700">Login</button>
        </form>
        <p className="mt-6 text-sm text-slate-600">New to CampusVoice? <Link to="/register" className="text-sky-600 hover:underline">Create an account</Link>.</p>
      </div>
    </div>
  );
};

export default Login;
