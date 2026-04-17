import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { User, Mail, Lock, UserPlus, ShieldCheck, Stethoscope, ArrowRight, CheckCircle2 } from 'lucide-react';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'patient'
  });
  const [loading, setLoading] = useState(false);
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signup(formData.name, formData.email, formData.password, formData.role);
      toast.success('Registration successful. Welcome to HealthBook!');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed. Please check your details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] w-full flex items-center justify-center p-6 bg-slate-50/50">
      <div className="w-full max-w-2xl bg-white rounded-[2rem] shadow-[0_20px_70px_-10px_rgba(0,0,0,0.05)] border border-slate-100 overflow-hidden">
        <div className="p-10 md:p-14">
          <div className="text-center mb-12 space-y-3">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner">
              <UserPlus className="w-8 h-8" />
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Create Your Account</h1>
            <p className="text-slate-500 font-bold text-lg">Join Karad's premium healthcare network</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                <div className="relative group">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-primary transition-colors" />
                  <input
                    type="text"
                    required
                    placeholder="Rahul Patil"
                    className="input-field pl-14 h-14"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-primary transition-colors" />
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    className="input-field pl-14 h-14"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-primary transition-colors" />
                  <input
                    type="password"
                    required
                    placeholder="Create a password"
                    className="input-field pl-14 h-14"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">I am a...</label>
                <div className="flex gap-3">
                   <button 
                      type="button" 
                      onClick={() => setFormData({...formData, role: 'patient'})}
                      className={`flex-1 h-14 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all border-2 flex items-center justify-center gap-2 ${formData.role === 'patient' ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-50 border-transparent text-slate-400 hover:bg-slate-100'}`}
                   >
                      <User className="w-4 h-4" /> Patient
                   </button>
                   <button 
                      type="button" 
                      onClick={() => setFormData({...formData, role: 'doctor'})}
                      className={`flex-1 h-14 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all border-2 flex items-center justify-center gap-2 ${formData.role === 'doctor' ? 'bg-slate-900 border-slate-900 text-white shadow-lg' : 'bg-slate-50 border-transparent text-slate-400 hover:bg-slate-100'}`}
                   >
                      <Stethoscope className="w-4 h-4" /> Doctor
                   </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary h-16 text-sm font-black flex items-center justify-center gap-4 mt-4 shadow-xl shadow-primary/20 group"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Creating Account...</span>
                </div>
              ) : (
                  <>Get Started Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
              )}
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-slate-50 text-center">
             <p className="text-slate-500 font-bold text-sm">
               Already have an account? 
               <Link to="/login" className="text-primary hover:text-primary-dark transition-colors ml-2 font-black inline-flex items-center gap-1">
                 Sign In <ArrowRight className="w-4 h-4" />
               </Link>
             </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
             <div className="flex items-center gap-2 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                <CheckCircle2 className="w-3.5 h-3.5" /> 256-bit Encryption
             </div>
             <div className="flex items-center gap-2 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                <ShieldCheck className="w-3.5 h-3.5" /> Data Protection
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
