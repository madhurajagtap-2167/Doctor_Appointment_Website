import React, { useState, useEffect, useContext } from 'react';
import api from '../api';
import { toast } from 'react-toastify';
import { AuthContext } from '../context/AuthContext';
import { LayoutGrid, Users, Stethoscope, Calendar, Clock, BarChart3, ShieldAlert, CheckCircle2, XCircle, Activity, Sparkles, LogOut, Terminal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import InitialsAvatar from '../components/InitialsAvatar';

const AdminDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [stats, setStats] = useState({ total: 0, users: 0, doctors: 0 });
  const [loading, setLoading] = useState(true);
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const appointmentsRes = await api.get('/appointments');
      const doctorsRes = await api.get('/doctors');
      
      setAppointments(appointmentsRes.data);
      setStats({
        total: appointmentsRes.data.length,
        users: 1542, // Mock total users
        doctors: doctorsRes.data.length
      });
    } catch (error) {
      toast.error('Failed to sync administrative data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await api.put(`/appointments/${id}/status`, { status });
      toast.success(`Record updated to ${status}`);
      fetchData();
    } catch (error) {
      toast.error('Administrative override failed');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) return (
    <div className="min-h-screen flex flex-col justify-center items-center space-y-6 bg-slate-50">
        <div className="relative">
            <div className="w-16 h-16 border-4 border-primary/10 border-t-primary rounded-full animate-spin"></div>
            <Terminal className="absolute inset-0 m-auto w-6 h-6 text-primary" />
        </div>
        <p className="text-slate-400 font-black tracking-widest text-[10px] uppercase text-center px-4">Initializing Surveillance Node...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50/50 pb-24">
      {/* Admin Masthead */}
      <div className="w-full bg-brand-blue py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-secondary/20"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center relative z-10 gap-12">
          <div className="flex items-center gap-8">
            <div className="w-24 h-24 bg-white/5 backdrop-blur-xl rounded-[2rem] border border-white/10 flex items-center justify-center text-white shadow-[0_20px_50px_rgba(0,0,0,0.5)] ring-4 ring-white/5 group transition-transform hover:rotate-6">
                <LayoutGrid className="w-12 h-12 text-primary" />
            </div>
            <div className="space-y-3">
               <div className="flex flex-wrap items-center gap-4">
                   <h1 className="text-5xl font-black text-white tracking-tighter uppercase italic leading-none">Governance<span className="text-secondary">Terminal</span></h1>
                   <div className="px-5 py-2 bg-red-500/10 text-red-500 text-[9px] font-black rounded-full border border-red-500/20 tracking-[0.2em] uppercase flex items-center gap-2 shadow-xl shadow-red-500/5">
                       <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                       ROOT ACCESS AUTHORIZED
                   </div>
               </div>
               <p className="text-slate-400 font-bold text-xl tracking-tight opacity-80 uppercase italic">Central Oversight • <span className="text-primary not-italic">HealthBook Network</span></p>
            </div>
          </div>
          
          <div className="flex gap-6">
             <div className="glass-card px-8 py-6 rounded-[2rem] border-white/5 text-center min-w-[180px]">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 opacity-60">Verified Staff</p>
               <p className="text-4xl font-black text-white">{stats.doctors}</p>
             </div>
             <div className="glass-card px-8 py-6 rounded-[2rem] border-white/5 text-center min-w-[180px]">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 opacity-60">User Registry</p>
               <p className="text-4xl font-black text-secondary">{stats.users}</p>
             </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-10 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[
                { label: 'Total Network Syncs', value: stats.total, icon: BarChart3, color: 'primary' },
                { label: 'Registered Data', value: stats.users, icon: Users, color: 'secondary' },
                { label: 'Active Specialists', value: stats.doctors, icon: Stethoscope, color: 'text-green-500' },
                { label: 'Network Integrity', value: '99.99%', icon: ShieldAlert, color: 'text-amber-500' }
            ].map((stat, i) => (
                <div key={i} className="card p-8 bg-white shadow-2xl hover:shadow-primary/10 flex items-center gap-6 group transition-all duration-500">
                    <div className={`w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 border border-slate-100 group-hover:bg-primary group-hover:text-white group-hover:scale-110 transition-all duration-500 shadow-inner`}>
                        <stat.icon className="w-8 h-8" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{stat.label}</p>
                        <p className="text-3xl font-black text-slate-900 tracking-tighter">{stat.value}</p>
                    </div>
                </div>
            ))}
        </div>

        <div className="card bg-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.12)] border-none overflow-hidden">
            <div className="p-10 border-b border-slate-100 bg-white flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-5">
                    <div className="w-2 h-10 bg-primary rounded-full shadow-lg shadow-primary/20"></div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">
                        Network Appointments <span className="text-primary">Stream</span>
                    </h2>
                </div>
                <div className="flex items-center gap-6">
                    <div className="px-6 py-2.5 bg-slate-50 rounded-2xl text-[10px] font-black tracking-[0.2em] text-slate-400 uppercase border border-slate-100 flex items-center gap-3">
                        <Activity className="w-4 h-4 text-primary animate-pulse" />
                        Live Sync: Active
                    </div>
                    <button 
                        onClick={handleLogout}
                        className="px-6 py-2.5 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border border-red-100 transition-all flex items-center gap-2"
                    >
                        <LogOut className="w-4 h-4" /> Terminate Node
                    </button>
                </div>
            </div>
            
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/80 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-100">
                            <th className="p-10">Subject Identity</th>
                            <th className="p-10">Assigned Officer</th>
                            <th className="p-10">Sync Timeline</th>
                            <th className="p-10">System State</th>
                            <th className="p-10 text-right">Root Overrides</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {appointments.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="p-32 text-center">
                                    <div className="flex flex-col items-center gap-5 text-slate-200">
                                        <ShieldAlert className="w-20 h-20 opacity-20" />
                                        <p className="font-black text-xl uppercase italic tracking-tighter">Null payload returned from appointments node.</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            appointments.map(appt => (
                                <tr key={appt.id} className="hover:bg-slate-50/50 transition-all duration-500 group">
                                    <td className="p-10">
                                        <div className="flex items-center gap-5">
                                            <InitialsAvatar name={appt.patient_name} className="w-14 h-14 rounded-2xl" size="text-xl" />
                                            <div>
                                                <p className="font-black text-slate-900 tracking-tight text-lg leading-tight mb-1">{appt.patient_name}</p>
                                                <p className="text-xs font-bold text-slate-400 lowercase">{appt.patient_email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-10">
                                        <div className="space-y-1">
                                            <p className="font-black text-primary leading-tight text-base tracking-tight italic uppercase">{appt.doctor_name}</p>
                                            <div className="flex items-center gap-2">
                                                <Sparkles className="w-3 h-3 text-secondary" />
                                                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Medical Professional</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-10">
                                        <div className="space-y-2">
                                            <p className="font-black text-slate-700 text-sm italic">{new Date(appt.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                                            <div className="flex items-center gap-2 text-[10px] text-slate-400 font-black uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-xl w-fit border border-slate-200">
                                                <Clock className="w-3.5 h-3.5" /> {appt.time}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-10">
                                        <span className={`px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-sm border
                                            ${appt.status === 'Pending' ? 'bg-amber-50 text-amber-600 border-amber-100 ring-4 ring-amber-500/5' : 
                                              appt.status === 'Confirmed' ? 'bg-green-50 text-green-600 border-green-100 ring-4 ring-green-500/5' : 
                                              'bg-red-50 text-red-600 border-red-100 ring-4 ring-red-500/5'}`}>
                                            {appt.status}
                                        </span>
                                    </td>
                                    <td className="p-10">
                                         <div className="flex justify-end items-center gap-4">
                                            {appt.status !== 'Confirmed' && (
                                                <button 
                                                    onClick={() => handleStatusChange(appt.id, 'Confirmed')} 
                                                    className="w-12 h-12 bg-white text-slate-300 hover:text-green-500 hover:bg-green-50 rounded-2xl transition-all duration-300 border border-slate-100 shadow-lg shadow-slate-200/50 flex items-center justify-center group/btn active:scale-90"
                                                    title="Bypass Security: Force Confirm"
                                                >
                                                    <CheckCircle2 className="w-6 h-6 group-hover/btn:scale-110 transition-transform"/>
                                                </button>
                                            )}
                                            <button 
                                                onClick={() => handleStatusChange(appt.id, 'Cancelled')} 
                                                className="w-12 h-12 bg-white text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all duration-300 border border-slate-100 shadow-lg shadow-slate-200/50 flex items-center justify-center group/btn active:scale-90"
                                                title="Security Protocol: Force Void"
                                            >
                                                <XCircle className="w-6 h-6 group-hover/btn:scale-110 transition-transform"/>
                                            </button>
                                         </div>
                                    </td>
                                </tr>
                            )
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
