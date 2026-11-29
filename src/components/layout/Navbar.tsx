import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Menu, X, Search, Bell, MapPin, LogOut } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Avatar } from '@/components/common/Avatar';
import { Badge } from '@/components/common/Badge';
import { cn } from '@/utils/cn';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isAuthenticated } = useAuth();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary-200">
              TS
            </div>
            <span className="font-display font-bold text-xl text-slate-900 tracking-tight">Trip<span className="text-primary-600">Sphere</span></span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-1">
              <MapPin className="h-5 w-5 text-primary-600" />
              <span className="text-sm font-medium text-slate-600 hidden sm:block">Any destination</span>
            </div>
            <Link
              to="/explore"
              className={cn('px-4 py-2 rounded-2xl text-sm font-medium transition-colors', isActive('/explore') ? 'bg-primary-50 text-primary-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900')}
            >
              Explore
            </Link>
            {isAuthenticated && (
              <Link
                to="/dashboard"
                className={cn('px-4 py-2 rounded-2xl text-sm font-medium transition-colors', isActive('/dashboard') ? 'bg-primary-50 text-primary-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900')}
              >
                Dashboard
              </Link>
            )}
          </div>

          {/* Search + Actions */}
          <div className="hidden md:flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search trips, destinations..."
                className="w-full px-4 py-2 rounded-2xl pl-10 border border-slate-200 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                onClick={handleSearch}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary-600"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>

            <Button variant="outline" size="sm" onClick={() => navigate('/create-trip')}>
              <MapPin className="h-3.5 w-3.5 mr-2" />
              Create Trip
            </Button>

            <div className="flex items-center gap-2">
              {isAuthenticated ? (
                <>
                  <button className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors relative" aria-label="Notifications">
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
                  </button>
                  <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                    <Avatar src={user?.profilePhotoUrl} alt="Profile" size="sm" />
                    <div className="hidden md:block text-left">
                      <p className="text-sm font-medium text-slate-900 leading-tight">{user?.displayName}</p>
                      <Badge variant="outline" className="text-xs">{user?.role}</Badge>
                    </div>
                    <button onClick={handleLogout} className="text-xs text-rose-600 hover:text-rose-700 font-medium px-3 py-1.5 rounded-lg hover:bg-rose-50 transition-colors">
                      Sign out
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">Log in</Link>
                  <Link to="/register" className="px-4 py-2 rounded-2xl bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm shadow-primary-200">
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-100">
          <div className="px-4 py-4 space-y-4">
            <Link to="/explore" className={cn('block px-3 py-2 rounded-2xl text-sm font-medium transition-colors', isActive('/explore') ? 'bg-primary-50 text-primary-600' : 'text-slate-600 hover:bg-slate-50')}>
              Explore Trips
            </Link>
            {isAuthenticated && (
              <>
                <Link to="/dashboard" className={cn('block px-3 py-2 rounded-2xl text-sm font-medium transition-colors', isActive('/dashboard') ? 'bg-primary-50 text-primary-600' : 'text-slate-600 hover:bg-slate-50')}>
                  Dashboard
                </Link>
                <Link to="/my-trips" className="block px-3 py-2 rounded-2xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                  My Trips
                </Link>
                <Link to="/saved-trips" className="block px-3 py-2 rounded-2xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                  Saved Trips
                </Link>
                <Link to="/create-trip" className="block px-3 py-2 rounded-2xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                  Create Trip
                </Link>
                <button onClick={handleLogout} className="block w-full text-left px-3 py-2 rounded-2xl text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors">
                  Sign out
                </button>
              </>
            )}
            {!isAuthenticated && (
              <>
                <Link to="/login" className="block px-3 py-2 rounded-2xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">Log in</Link>
                <Link to="/register" className="block px-3 py-2 rounded-2xl bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition-colors">Sign up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};