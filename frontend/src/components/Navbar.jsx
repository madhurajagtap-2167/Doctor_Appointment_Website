import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, User as UserIcon, Calendar, Activity, ChevronDown, Sparkles } from 'lucide-react';
import InitialsAvatar from './InitialsAvatar';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white/70 backdrop-blur-2xl border-b border-slate-200/50 sticky top-0 z-50 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-all duration-500 shadow-inner group-hover:rotate-12">
                <img src="/logo.png" alt="HealthBook Logo" className="w-8 h-8 object-contain" />
              </div>
              <span className="font-extrabold text-3xl tracking-tighter text-slate-900 uppercase italic leading-none">Health<span className="text-primary">Book</span></span>
            </Link>
          </div>
          
          <div className="flex items-center gap-10">
            {user?.role !== 'admin' && (
              <div className="hidden lg:flex items-center gap-8">
                <Link to="/" className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-primary transition-all">Home</Link>
                {user?.role !== 'doctor' && (
                  <Link to="/doctors" className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-primary transition-all flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary" /> Find Doctors
                  </Link>
                )}
              </div>
            )}
            
            {user ? (
              <div className="flex items-center gap-6">
                <Link 
                  to={user.role === 'admin' ? '/admin' : user.role === 'doctor' ? '/doctor-dashboard' : '/my-appointments'}
                  className="flex items-center gap-3 bg-primary text-white px-7 py-3.5 rounded-2xl hover:bg-primary-dark font-black text-[11px] uppercase tracking-[0.2em] transition-all shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 group"
                >
                  <Calendar className="w-4 h-4" /> Go to Dashboard
                </Link>
                <div className="flex items-center gap-5 border-l border-slate-200/60 pl-8">
                  <InitialsAvatar name={user.name} className="w-11 h-11 rounded-2xl" size="text-sm" />
                  <div className="hidden sm:block">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Account</p>
                    <p className="font-black text-slate-900 text-sm leading-none uppercase italic">{user.name?.split(' ')[0]}</p>
                  </div>
                  <button onClick={handleLogout} className="text-slate-300 hover:text-red-500 transition-all ml-2 hover:scale-110 active:scale-90" title="Sign Out">
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-8">
                <Link to="/login" className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-primary transition-all">Login</Link>
                <Link to="/signup" className="btn-primary px-9 py-4 text-[11px] font-black uppercase tracking-[0.2em] shadow-2xl shadow-primary/20">Sign Up</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
