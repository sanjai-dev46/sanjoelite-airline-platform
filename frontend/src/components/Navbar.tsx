import React, { useState } from 'react';
import { Menu, X, LogOut, LogIn, Home, Plane, User } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem('user');
  const user = isLoggedIn ? JSON.parse(localStorage.getItem('user') || '{}') : null;

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  const isActive = (path: string) => {
    return location.pathname === path
      ? 'text-brand-dark font-semibold'
      : 'text-gray-700 hover:text-brand-dark';
  };

  const navLinks = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Search Flights', path: '/search', icon: Plane },
    { label: 'My Bookings', path: '/bookings', icon: Plane },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-2xl text-brand-dark"
          >
            <Plane className="w-6 h-6" />
            SanjoElite
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ label, path, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-1 transition-colors ${isActive(path)}`}
              >
                <Icon size={18} />
                {label}
              </Link>
            ))}
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <div className="hidden md:flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <User size={18} className="text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">
                    {user?.name || 'User'}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-3">
                <Link
                  to="/login"
                  className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <LogIn size={18} />
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              className="md:hidden z-50 text-gray-900"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200">
            {navLinks.map(({ label, path, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-2 px-4 py-3 transition-colors ${isActive(path)}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Icon size={18} />
                {label}
              </Link>
            ))}
            {isLoggedIn && (
              <>
                <div className="px-4 py-3 border-t border-gray-100 flex items-center gap-2">
                  <User size={18} className="text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">
                    {user?.name || 'User'}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left flex items-center gap-2 px-4 py-3 text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            )}
            {!isLoggedIn && (
              <Link
                to="/login"
                className="block px-4 py-3 text-gray-700 hover:bg-gray-100 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <LogIn size={18} className="inline mr-2" />
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
