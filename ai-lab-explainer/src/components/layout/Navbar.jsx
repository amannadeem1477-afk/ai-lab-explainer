import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Activity, Menu, X, ChevronDown, User, LayoutDashboard, FileText, LogOut, Settings, Beaker } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, signOut, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleSignOut = () => {
    signOut();
    navigate('/');
    setUserMenuOpen(false);
  };

  const planBadge = {
    free: { label: 'Free', color: 'bg-gray-100 text-gray-600' },
    pro: { label: 'Pro', color: 'bg-primary-100 text-primary-700' },
    doctor: { label: 'Doctor', color: 'bg-accent-100 text-accent-700' },
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-surface-200" style={{ boxShadow: '0 1px 8px rgba(0,0,0,0.06)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-md group-hover:shadow-primary-200 transition-shadow">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-display font-bold text-lg text-surface-900 leading-none block">AI Lab</span>
              <span className="text-xs text-primary-600 font-body font-medium leading-none">Result Explainer</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className={`nav-link px-4 py-2 text-sm font-medium rounded-lg transition-colors ${isActive('/dashboard') ? 'text-primary-600 bg-primary-50' : 'text-surface-600 hover:text-surface-900 hover:bg-surface-100'}`}>
                  Dashboard
                </Link>
                <Link to="/upload" className={`nav-link px-4 py-2 text-sm font-medium rounded-lg transition-colors ${isActive('/upload') ? 'text-primary-600 bg-primary-50' : 'text-surface-600 hover:text-surface-900 hover:bg-surface-100'}`}>
                  Upload Report
                </Link>
                <Link to="/history" className={`nav-link px-4 py-2 text-sm font-medium rounded-lg transition-colors ${isActive('/history') ? 'text-primary-600 bg-primary-50' : 'text-surface-600 hover:text-surface-900 hover:bg-surface-100'}`}>
                  History
                </Link>
              </>
            ) : (
              <>
                <Link to="/#features" className="nav-link px-4 py-2 text-sm font-medium text-surface-600 hover:text-surface-900 rounded-lg hover:bg-surface-100 transition-colors">Features</Link>
                <Link to="/pricing" className="nav-link px-4 py-2 text-sm font-medium text-surface-600 hover:text-surface-900 rounded-lg hover:bg-surface-100 transition-colors">Pricing</Link>
              </>
            )}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-surface-100 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-sm font-semibold">
                    {user?.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-medium text-surface-800 leading-none">{user?.name}</p>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${planBadge[user?.plan || 'free'].color}`}>
                      {planBadge[user?.plan || 'free'].label}
                    </span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-surface-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 top-12 w-56 bg-white rounded-2xl shadow-xl border border-surface-200 py-2 z-50 animate-fade-in">
                    <div className="px-4 py-3 border-b border-surface-100">
                      <p className="text-sm font-semibold text-surface-900">{user?.name}</p>
                      <p className="text-xs text-surface-500">{user?.email}</p>
                    </div>
                    <Link to="/dashboard" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-surface-700 hover:bg-surface-50 transition-colors">
                      <LayoutDashboard className="w-4 h-4 text-surface-400" /> Dashboard
                    </Link>
                    <Link to="/history" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-surface-700 hover:bg-surface-50 transition-colors">
                      <FileText className="w-4 h-4 text-surface-400" /> My Reports
                    </Link>
                    <Link to="/pricing" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-surface-700 hover:bg-surface-50 transition-colors">
                      <Beaker className="w-4 h-4 text-surface-400" /> Upgrade Plan
                    </Link>
                    <div className="border-t border-surface-100 mt-1 pt-1">
                      <button onClick={handleSignOut} className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 w-full transition-colors">
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/auth" className="btn btn-ghost text-sm py-2 px-4">Sign In</Link>
                <Link to="/auth?mode=signup" className="btn btn-primary text-sm py-2 px-4">Get Started</Link>
              </div>
            )}

            {/* Mobile menu toggle */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-lg hover:bg-surface-100 transition-colors">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-surface-100 py-3 animate-fade-in">
            {isAuthenticated ? (
              <div className="space-y-1">
                <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 text-sm font-medium text-surface-700 hover:bg-surface-100 rounded-lg">Dashboard</Link>
                <Link to="/upload" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 text-sm font-medium text-surface-700 hover:bg-surface-100 rounded-lg">Upload Report</Link>
                <Link to="/history" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 text-sm font-medium text-surface-700 hover:bg-surface-100 rounded-lg">History</Link>
                <button onClick={handleSignOut} className="block w-full text-left px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg">Sign Out</button>
              </div>
            ) : (
              <div className="space-y-1">
                <Link to="/pricing" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 text-sm font-medium text-surface-700 hover:bg-surface-100 rounded-lg">Pricing</Link>
                <Link to="/auth" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 text-sm font-medium text-surface-700 hover:bg-surface-100 rounded-lg">Sign In</Link>
                <Link to="/auth?mode=signup" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 text-sm font-semibold text-primary-600 hover:bg-primary-50 rounded-lg">Get Started Free</Link>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Backdrop for user menu */}
      {userMenuOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
      )}
    </nav>
  );
}
