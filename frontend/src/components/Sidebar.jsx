import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();
  const links = user?.role === 'admin'
    ? [
        { label: 'Admin Dashboard', to: '/admin' },
        { label: 'Manage Complaints', to: '/admin/complaints' },
        { label: 'Manage Users', to: '/admin/users' },
        { label: 'Analytics', to: '/admin/analytics' }
      ]
    : [
        { label: 'Student Dashboard', to: '/dashboard' },
        { label: 'Create Complaint', to: '/create-complaint' },
        { label: 'Complaint Feed', to: '/feed' },
        { label: 'My Complaints', to: '/my-complaints' },
        { label: 'Notifications', to: '/notifications' },
        { label: 'Profile', to: '/profile' }
      ];

  return (
    <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-white p-5 lg:block">
      <div className="space-y-6">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Navigation</h2>
        </div>
        <nav className="space-y-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-sky-600 text-white' : 'text-slate-700 hover:bg-slate-100'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
