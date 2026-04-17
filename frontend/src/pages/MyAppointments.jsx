import React, { useState, useEffect, useContext } from 'react';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { Calendar, Clock, XCircle, FileText, ChevronRight, LayoutDashboard, HeartPulse, Activity, Sparkles, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import InitialsAvatar from '../components/InitialsAvatar';

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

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

  const handleCancel = async (id) => {
    if(!window.confirm('Are you sure you want to cancel this appointment?')) return;
    
    try {
      await api.delete(`/appointments/${id}`);
      toast.success('Appointment cancelled');
      fetchAppointments();
    } catch (error) {
      toast.error('Failed to cancel appointment');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Confirmed': return <span className="bg-green-50 text-green-600 px-5 py-2 rounded-2xl text-[10px] font-black tracking-[0.2em] uppercase border border-green-100 ring-2 ring-green-500/5 shadow-sm">Confirmed</span>;
      case 'Pending': return <span className="bg-amber-50 text-amber-600 px-5 py-2 rounded-2xl text-[10px] font-black tracking-[0.2em] uppercase border border-amber-100 ring-2 ring-amber-500/5 shadow-sm">Pending</span>;
      case 'Cancelled': return <span className="bg-red-50 text-red-600 px-5 py-2 rounded-2xl text-[10px] font-black tracking-[0.2em] uppercase border border-red-100 ring-2 ring-red-500/5 shadow-sm">Cancelled</span>;
      default: return null;
    }
  };

  if (loading) return (
    <div className="min-h-screen flex flex-col justify-center items-center space-y-6 bg-slate-50">
        <div className="relative">
            <div className="w-16 h-16 border-4 border-primary/10 border-t-primary rounded-full animate-spin"></div>
            <Activity className="absolute inset-0 m-auto w-6 h-6 text-primary animate-pulse" />
        </div>
        <p className="text-slate-400 font-black tracking-widest text-[10px] uppercase">Retrieving Health Data...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50/50 pb-24">
      {/* Premium Dashboard Header */}
      <div className="w-full bg-white border-b border-slate-200 py-16 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center relative z-10 gap-8">
            <div className="flex items-center gap-7">
                <div className="w-20 h-20 bg-primary text-white rounded-[2rem] flex items-center justify-center shadow-[0_20px_50px_rgba(99,102,241,0.2)] ring-4 ring-slate-50 transition-transform hover:rotate-6">
                    <LayoutDashboard className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                   <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">Patient <span className="text-primary">Journal</span></h1>
                   <p className="text-slate-500 font-bold text-lg">Identity: <span className="text-primary tracking-normal font-black">{user?.name}</span></p>
                </div>
            </div>
            <div className="flex items-center gap-4">
               <div className="hidden lg:flex items-center gap-3 px-6 py-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Portal Connected</span>
               </div>
               <Link to="/doctors" className="btn-primary flex items-center gap-3 group">
                   Find Specialist <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
               </Link>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Quick Stats & Profile */}
            <div className="lg:col-span-3 space-y-8">
                <div className="card p-8 bg-brand-blue text-white border-none shadow-[0_25px_60px_-15px_rgba(2,6,23,0.3)] relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20"></div>
                    <div className="relative z-10">
                        <HeartPulse className="w-12 h-12 mb-6 text-primary group-hover:scale-110 transition-transform duration-500" />
                        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-2">Network Consultations</h3>
                        <p className="text-5xl font-black tracking-tighter italic">{appointments.length}</p>
                        <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Next Scheduled</span>
                            <Sparkles className="w-4 h-4 text-accent animate-pulse" />
                        </div>
                    </div>
                </div>
                
                <div className="card p-8 bg-white shadow-2xl hover:shadow-primary/5 transition-all">
                    <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                        <User className="w-4 h-4 text-primary" /> Verified Profile
                    </h3>
                    <div className="flex items-center gap-5">
                        <div className="w-16 h-16 bg-gradient-to-tr from-slate-100 to-slate-200 rounded-3xl flex items-center justify-center font-black text-slate-600 border-4 border-slate-50 shadow-inner text-2xl uppercase group-hover:scale-105 transition-transform">{user?.name?.charAt(0)}</div>
                        <div>
                            <p className="font-black text-slate-900 leading-none text-lg tracking-tight mb-1">{user?.name}</p>
                            <p className="text-xs text-slate-400 font-bold lowercase truncate max-w-[150px]">{user?.email}</p>
                        </div>
                    </div>
                    <div className="mt-8 space-y-3">
                        <div className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                             Patient ID: HP-3921-X
                        </div>
                    </div>
                </div>
            </div>

            {/* Appointments List */}
            <div className="lg:col-span-9 space-y-10">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-black text-slate-900 flex items-center gap-5 italic uppercase tracking-tighter">
                        <div className="w-2.5 h-10 bg-primary rounded-full shadow-lg shadow-primary/20"></div>
                        Upcoming Engagements
                    </h2>
                </div>

                {appointments.length === 0 ? (
                    <div className="card bg-white p-24 text-center border-none shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                        <div className="relative z-10">
                            <div className="w-24 h-24 bg-slate-50 text-slate-200 rounded-[2rem] flex items-center justify-center mx-auto mb-10 border-2 border-slate-100">
                                <Clock className="w-12 h-12" />
                            </div>
                            <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Timeline is Empty</h3>
                            <p className="text-slate-500 font-medium mb-12 max-w-sm mx-auto leading-relaxed">No medical consultations are currently synchronized with your HealthBook profile.</p>
                            <Link to="/doctors" className="btn-primary">Connect with Specialists</Link>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {appointments.map(appt => (
                            <div key={appt.id} className="card p-10 group relative overflow-hidden bg-white hover:border-primary/20 transition-all duration-700 shadow-xl hover:shadow-2xl">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-[5rem] -z-10 group-hover:bg-primary/5 transition-all duration-500"></div>
                                
                                <div className="flex justify-between items-start mb-10">
                                    <div className="flex items-center gap-5">
                                        <div className="w-16 h-16 bg-white rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-100 group-hover:border-primary transition-all duration-500 group-hover:scale-105">
                                            <InitialsAvatar name={appt.doctor_name} className="w-full h-full" size="text-xl" />
                                        </div>
                                        <div>
                                            <h3 className="font-black text-xl text-slate-900 leading-tight group-hover:text-primary transition-colors tracking-tight">{appt.doctor_name}</h3>
                                            <p className="text-[10px] font-black text-slate-400 tracking-[0.2em] uppercase mt-1">{appt.specialization}</p>
                                        </div>
                                    </div>
                                    {getStatusBadge(appt.status)}
                                </div>
                                
                                <div className="space-y-4 mb-10">
                                    <div className="flex items-center gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-100 group-hover:bg-white transition-colors">
                                        <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-lg border border-slate-100"><Calendar className="w-5 h-5 text-primary" /></div>
                                        <div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5 whitespace-nowrap">Consult Date</p>
                                            <span className="text-sm font-black text-slate-800 italic uppercase">{new Date(appt.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-100 group-hover:bg-white transition-colors">
                                        <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-lg border border-slate-100"><Clock className="w-5 h-5 text-secondary" /></div>
                                        <div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5 whitespace-nowrap">Sync Time</p>
                                            <span className="text-sm font-black text-slate-800 italic uppercase">{appt.time}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-4">
                                    {appt.medical_record && (
                                        <a 
                                            href={`http://localhost:5000/${appt.medical_record}`} 
                                            target="_blank" 
                                            rel="noopener noreferrer" 
                                            className="w-full h-16 bg-primary/5 text-primary border border-primary/20 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-primary hover:text-white transition-all duration-300 shadow-lg shadow-primary/5"
                                        >
                                            <FileText className="w-5 h-5" /> View Digital History
                                        </a>
                                    )}

                                    {appt.status !== 'Cancelled' && (
                                        <button 
                                            onClick={() => handleCancel(appt.id)}
                                            className="w-full h-16 bg-white text-red-400 border border-red-100 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all active:scale-95"
                                        >
                                            <XCircle className="w-5 h-5" /> Terminate Booking
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default MyAppointments;
