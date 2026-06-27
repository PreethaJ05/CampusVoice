import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="border-b border-slate-200 bg-white shadow-sm">
      <div className="container flex items-center justify-between px-4 py-4 lg:px-0">
        <Link to="/" className="text-xl font-semibold text-sky-700">
          CampusVoice
        </Link>
        <div className="flex items-center gap-3 text-sm text-slate-700">
          <Link to="/" className="hover:text-sky-600">Home</Link>
          {!user && <Link to="/login" className="hover:text-sky-600">Login</Link>}
          {!user && <Link to="/register" className="hover:text-sky-600">Register</Link>}
          {user && (
            <>
              <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="hover:text-sky-600">
                Dashboard
              </Link>
              <button onClick={handleLogout} className="rounded bg-sky-600 px-4 py-2 text-white hover:bg-sky-700">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
