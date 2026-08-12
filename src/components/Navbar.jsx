import { Link, useNavigate } from 'react-router-dom';
import { User, LogOut, LayoutDashboard, Users, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 group h-full py-2">
            <img
              src="/logo.png"
              alt="রক্ত বন্ধু - Rokto Bondhu"
              className="h-12 md:h-14 w-auto object-contain group-hover:scale-105 transition-transform duration-200"
            />
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              হোম
            </Link>

            {!currentUser ? (
              <>
                <Link to="/login" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                  লগইন
                </Link>
                <Link to="/register" className="btn-primary flex items-center gap-2">
                  <User className="w-4 h-4" />
                  রেজিস্ট্রেশন
                </Link>
              </>
            ) : (
              <>
                {currentUser.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="text-gray-700 hover:text-primary-600 font-medium transition-colors flex items-center gap-1"
                  >
                    <Users className="w-4 h-4" />
                    অ্যাডমিন প্যানেল
                  </Link>
                )}
                {currentUser.role === 'donor' && (
                  <Link
                    to="/dashboard"
                    className="text-gray-700 hover:text-primary-600 font-medium transition-colors flex items-center gap-1"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    ড্যাশবোর্ড
                  </Link>
                )}
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-sm font-semibold text-gray-900">{currentUser.name}</div>
                    <div className="text-xs text-primary-600 capitalize">{currentUser.role}</div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                    title="লগআউট"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </>
            )}
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 space-y-2">
            <Link
              to="/"
              className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
              onClick={() => setMobileOpen(false)}
            >
              হোম
            </Link>
            {!currentUser ? (
              <>
                <Link
                  to="/login"
                  className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
                  onClick={() => setMobileOpen(false)}
                >
                  লগইন
                </Link>
                <Link
                  to="/register"
                  className="block btn-primary text-center"
                  onClick={() => setMobileOpen(false)}
                >
                  রেজিস্ট্রেশন করুন
                </Link>
              </>
            ) : (
              <>
                {currentUser.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
                    onClick={() => setMobileOpen(false)}
                  >
                    অ্যাডমিন প্যানেল
                  </Link>
                )}
                {currentUser.role === 'donor' && (
                  <Link
                    to="/dashboard"
                    className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
                    onClick={() => setMobileOpen(false)}
                  >
                    ড্যাশবোর্ড
                  </Link>
                )}
                <div className="px-3 py-2 text-sm text-gray-600 border-t border-gray-100 pt-3 mt-3">
                  {currentUser.name}
                </div>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 font-medium"
                >
                  লগআউট
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
