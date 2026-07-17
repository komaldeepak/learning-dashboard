import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-3xl bg-white/[0.05] border-b border-white/[0.1]">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-3 hover:opacity-80 transition"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg">LS</span>
            </div>
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-bold text-xl hidden sm:block">LearnSphere</span>
          </button>

          {/* Desktop Navigation */}
          {user && (
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => navigate('/dashboard')} className="text-gray-400 hover:text-white transition-colors">Courses</button>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Progress</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Community</a>
            </div>
          )}

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {user ? (
              <>
                {/* User Avatar with Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 p-2 hover:bg-white/[0.1] rounded-lg transition-colors"
                  >
                    <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full border border-purple-500/30" />
                    <span className="hidden sm:inline text-sm text-white">{user.name}</span>
                  </button>

                  {/* Dropdown Menu */}
                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 backdrop-blur-3xl bg-white/[0.05] border border-white/[0.1] rounded-lg shadow-xl p-2">
                      <div className="px-4 py-2 border-b border-white/[0.1]">
                        <p className="text-sm text-gray-300">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          navigate('/dashboard');
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/[0.1] rounded transition mt-1"
                      >
                        Dashboard
                      </button>
                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          handleLogout();
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/[0.1] rounded transition"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>

                {/* Mobile Menu Button */}
                <button 
                  onClick={() => setIsOpen(!isOpen)}
                  className="md:hidden p-2 hover:bg-white/[0.1] rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate('/login')}
                  className="px-4 py-2 text-white text-sm font-semibold hover:text-purple-300 transition"
                >
                  Sign In
                </button>
                <button
                  onClick={() => navigate('/signup')}
                  className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-semibold rounded-lg hover:shadow-lg transition"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && user && (
          <div className="md:hidden mt-4 pt-4 border-t border-white/[0.1] flex flex-col gap-3">
            <button onClick={() => navigate('/dashboard')} className="text-gray-400 hover:text-white py-2 transition">Courses</button>
            <a href="#" className="text-gray-400 hover:text-white py-2 transition">Progress</a>
            <a href="#" className="text-gray-400 hover:text-white py-2 transition">Community</a>
            <button
              onClick={handleLogout}
              className="text-red-400 hover:text-red-300 py-2 transition text-left"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
