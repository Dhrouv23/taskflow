import React from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 bg-[#0e1726]/80 backdrop-blur-md border-b border-slate-800 px-4 py-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand / Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-600 to-emerald-400 flex items-center justify-center text-white font-extrabold shadow-lg shadow-primary-500/20">
            TF
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            Task<span className="text-primary-500">Flow</span>
          </span>
        </div>

        {/* User profile & Action */}
        {user && (
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-semibold text-slate-200">{user.name}</span>
              <span className="text-xs text-slate-400">{user.email}</span>
            </div>
            
            {/* Avatar block */}
            <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-sm font-bold text-primary-400">
              {user.name.charAt(0).toUpperCase()}
            </div>

            <button
              onClick={logout}
              className="inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-slate-300 bg-slate-800/60 border border-slate-700/60 rounded-xl hover:bg-slate-700/50 hover:text-white transition-all duration-200"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
