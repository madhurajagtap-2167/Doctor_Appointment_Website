import React, { useState, useEffect, useContext } from 'react';
import api from '../api';
import { toast } from 'react-toastify';
import { AuthContext } from '../context/AuthContext';
import { Mail, Clock, Stethoscope, FileText, Check, X, ShieldCheck, Activity, Users, Calendar as CalendarIcon, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import InitialsAvatar from '../components/InitialsAvatar';

const DoctorDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchAppointments = async () => {
    try {
      const { data } = await api.get('/appointments');
      setAppointments(data);
    } catch (error) {
      toast.error('Failed to fetch appointments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await api.put(`/appointments/${id}/status`, { status });
      toast.success(`Booking ${status.toLowerCase()} successfully`);
      fetchAppointments();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const staffMembers = [
    { id: 1, name: 'Sr. Sarah Jenkins', role: 'Chief Nurse', exp: '12 Years', image: 'https://i.pravatar.cc/150?img=47' },
    { id: 2, name: 'Michael Chen', role: 'Lab Technician', exp: '5 Years', image: 'https://i.pravatar.cc/150?img=11' },
  ];

  if (loading) return (
    <div className="min-h-screen flex flex-col justify-center items-center space-y-6 bg-slate-50">
        <div className="relative">
            <div className="w-16 h-16 border-4 border-primary/10 border-t-primary rounded-full animate-spin"></div>
            <Activity className="absolute inset-0 m-auto w-6 h-6 text-primary animate-pulse" />
        </div>
        <p className="text-slate-400 font-black tracking-widest text-[10px] uppercase">Initializing Specialist Portal...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50/50 pb-24">
      {/* Premium Portal Header */}
      <div className="w-full bg-brand-blue py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-secondary/20"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center relative z-10 gap-12">
            <div className="flex items-center gap-8">
                <div className="w-24 h-24 bg-white/5 backdrop-blur-xl rounded-[2rem] border border-white/10 flex items-center justify-center text-white shadow-[0_20px_50px_rgba(0,0,0,0.3)] ring-4 ring-white/5">
                    <Stethoscope className="w-12 h-12 text-primary" />
                </div>
                <div className="space-y-3">
                   <div className="flex items-center gap-4">
                       <h1 className="text-5xl font-black text-white tracking-tighter uppercase italic leading-none">Specialist <span className="text-secondary">Portal</span></h1>
                       <div className="px-4 py-1.5 bg-green-500/10 text-green-400 text-[10px] font-black rounded-full border border-green-500/20 tracking-[0.2em] uppercase flex items-center gap-2">
                           <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></div>
                           Live Node
                       </div>
                   </div>
                   <p className="text-slate-400 font-bold text-xl tracking-tight">Clinical Environment: <span className="text-primary tracking-normal font-black">{user?.name}</span></p>
                </div>
            </div>
            
            <div className="flex gap-6">
                <div className="glass-card px-8 py-6 rounded-[2rem] border-white/5 text-center min-w-[160px]">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 opacity-70">Total Consults</p>
                    <p className="text-4xl font-black text-white">{appointments.length + 158}</p>
                </div>
                <div className="glass-card px-8 py-6 rounded-[2rem] border-white/5 text-center min-w-[160px]">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 opacity-70">Pending Action</p>
                    <p className="text-4xl font-black text-primary animate-pulse">{appointments.filter(a => a.status === 'Pending').length}</p>
                </div>
            </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 -mt-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Sidebar Details */}
            <div className="lg:col-span-4 space-y-8">
                <div className="card p-10 bg-white shadow-2xl hover:shadow-indigo-500/10 transition-shadow">
                    <div className="flex items-center gap-5 mb-12">
                        <div className="w-20 h-20 bg-primary text-white rounded-3xl flex items-center justify-center font-black text-3xl shadow-xl shadow-primary/30 uppercase ring-4 ring-slate-50">
                            {user?.name?.split(' ').map(n => n[0]).slice(0,2).join('') || 'DR'}
                        </div>
                        <div>
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight">{user?.name}</h2>
                            <p className="text-[10px] font-black text-primary uppercase tracking-widest bg-primary/5 px-2 py-0.5 rounded-full w-fit mt-1">Certified Professional</p>
                        </div>
                    </div>
                    
                    <div className="space-y-6">
                        <div className="flex items-center gap-5 p-5 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-primary/20 hover:bg-white transition-all duration-300">
                             <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors border border-slate-100">
                                <Mail className="w-5 h-5" />
                             </div>
                             <span className="text-sm font-black text-slate-600 truncate">{user?.email}</span>
                        </div>
                        <div className="flex items-center gap-5 p-5 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-secondary/20 hover:bg-white transition-all duration-300">
                             <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-slate-400 group-hover:text-secondary transition-colors border border-slate-100">
                                <Clock className="w-5 h-5" />
                             </div>
                             <span className="text-sm font-black text-slate-600">Sync: 10:00 - 18:00</span>
                        </div>
                        <div className="flex items-center gap-5 p-5 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-green-500/20 hover:bg-white transition-all duration-300">
                             <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-slate-400 group-hover:text-green-500 transition-colors border border-slate-100">
                                <ShieldCheck className="w-5 h-5" />
                             </div>
                             <span className="text-xs font-black text-slate-400 uppercase tracking-widest">ID: HP-82910-KRD</span>
                        </div>
                    </div>

                    <button 
                        onClick={handleLogout}
                        className="w-full mt-10 py-4 rounded-2xl border-2 border-slate-100 text-slate-400 font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all"
                    >
                        <LogOut className="w-4 h-4" /> End Session
                    </button>
                </div>

                <div className="card p-10 bg-white">
                    <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                        <Users className="w-4 h-4 text-primary" /> Active Network Team
                    </h3>
                    <div className="space-y-8">
                        {staffMembers.map(staff => (
                            <div key={staff.id} className="flex items-center gap-5 group cursor-pointer">
                                <div className="relative">
                                    <InitialsAvatar name={staff.name} className="w-14 h-14 rounded-2xl" size="text-lg" />
                                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                                </div>
                                <div>
                                    <h4 className="font-black text-slate-800 text-sm tracking-tight">{staff.name}</h4>
                                    <p className="text-[10px] font-black text-primary uppercase tracking-widest opacity-80">{staff.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content: Appointments */}
            <div className="lg:col-span-8 space-y-10">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-black text-slate-900 flex items-center gap-5 italic uppercase tracking-tighter">
                        <div className="w-2.5 h-10 bg-primary rounded-full shadow-lg shadow-primary/20"></div>
                        Consultation Queue
                    </h2>
                </div>

                <div className="card bg-white overflow-hidden border-none shadow-2xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50/80 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                                    <th className="p-8">Patient Profile</th>
                                    <th className="p-8">Sync Schedule</th>
                                    <th className="p-8">Status</th>
                                    <th className="p-8 text-right">Decision Engine</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {appointments.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="p-24 text-center">
                                            <div className="flex flex-col items-center gap-4 text-slate-300">
                                                <Activity className="w-12 h-12 opacity-20" />
                                                <p className="font-bold text-lg italic tracking-tight">Zero active consultations in the current node.</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    appointments.map(appt => (
                                        <tr key={appt.id} className="hover:bg-slate-50/50 transition-all duration-500 group">
                                            <td className="p-8">
                                                <div className="flex items-center gap-5">
                                                    <InitialsAvatar name={appt.patient_name} className="w-14 h-14 rounded-2xl" size="text-xl" />
                                                    <div>
                                                        <p className="font-black text-slate-800 tracking-tight text-base">{appt.patient_name}</p>
                                                        <p className="text-xs font-bold text-slate-400 lowercase">{appt.patient_email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-8">
                                                <div className="space-y-2">
                                                    <p className="font-black text-slate-700 text-sm italic">{new Date(appt.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                                                    <div className="flex items-center gap-2 text-[10px] text-primary font-black uppercase tracking-widest border border-primary/10 bg-primary/5 px-3 py-1 rounded-xl w-fit">
                                                        <Clock className="w-3 h-3" /> {appt.time}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-8">
                                                <span className={`px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border shadow-sm transition-all
                                                    ${appt.status === 'Pending' ? 'bg-amber-50 text-amber-600 border-amber-100 ring-2 ring-amber-500/5' : 
                                                      appt.status === 'Confirmed' ? 'bg-green-50 text-green-600 border-green-100 ring-2 ring-green-500/5' : 
                                                      'bg-red-50 text-red-600 border-red-100 ring-2 ring-red-500/5'}`}>
                                                    {appt.status}
                                                </span>
                                            </td>
                                            <td className="p-8">
                                                <div className="flex justify-end items-center gap-4">
                                                    {appt.medical_record && (
                                                        <a 
                                                            href={`http://localhost:5000/${appt.medical_record}`} 
                                                            target="_blank" 
                                                            rel="noopener noreferrer" 
                                                            className="w-12 h-12 bg-primary/5 text-primary rounded-2xl flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 border border-primary/10 shadow-lg shadow-primary/5 group/link"
                                                            title="Analyze Patient Identity"
                                                        >
                                                            <FileText className="w-6 h-6 group-hover/link:scale-110 transition-transform"/>
                                                        </a>
                                                    )}
                                                    
                                                    {appt.status === 'Pending' && (
                                                        <div className="flex items-center gap-3">
                                                            <button 
                                                                onClick={() => handleStatusChange(appt.id, 'Confirmed')} 
                                                                className="w-12 h-12 bg-green-500 text-white rounded-2xl flex items-center justify-center hover:bg-green-600 transition-all shadow-xl shadow-green-500/20 active:scale-90"
                                                                title="Authorize Protocol"
                                                            >
                                                                <Check className="w-6 h-6"/>
                                                            </button>
                                                            <button 
                                                                onClick={() => handleStatusChange(appt.id, 'Cancelled')} 
                                                                className="w-12 h-12 bg-slate-100 text-slate-400 rounded-2xl flex items-center justify-center hover:bg-red-500 hover:text-white transition-all border border-slate-200 active:scale-90"
                                                                title="Deny Access"
                                                            >
                                                                <X className="w-6 h-6"/>
                                                            </button>
                                                        </div>
                                                    )}
                                                    
                                                    {appt.status === 'Confirmed' && (
                                                        <button 
                                                            onClick={() => handleStatusChange(appt.id, 'Cancelled')} 
                                                            className="px-6 py-2.5 bg-slate-50 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-slate-200 transition-all active:scale-95"
                                                        >
                                                            Terminate
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
