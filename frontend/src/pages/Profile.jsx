import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Profile</h1>
        <p className="mt-2 text-slate-600">View your account information and student details.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {[
          { label: 'Name', value: user?.name },
          { label: 'Email', value: user?.email },
          { label: 'Department', value: user?.department },
          { label: 'Roll Number', value: user?.rollNumber },
          { label: 'Role', value: user?.role }
        ].map((item) => (
          <div key={item.label} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{item.label}</p>
            <p className="mt-3 text-lg font-semibold text-slate-900">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
