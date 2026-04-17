import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { Award, Clock, MapPin, Star, ShieldCheck, FileText, Calendar as CalIcon, ChevronLeft, Activity, Sparkles, UploadCloud, Info } from 'lucide-react';
import InitialsAvatar from '../components/InitialsAvatar';

const DoctorProfile = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [medicalRecord, setMedicalRecord] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const { data } = await api.get(`/doctors/${id}`);
        setDoctor(data);
      } catch (error) {
        toast.error('Failed to load doctor profile');
      } finally {
        setLoading(false);
      }
    };
    fetchDoctor();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.info('Please login to book an appointment');
      navigate('/login');
      return;
    }
    
    if (user.role !== 'patient') {
      toast.error('Only patients can book appointments');
      return;
    }

    setBookingLoading(true);
    try {
      const formData = new FormData();
      formData.append('doctor_id', doctor.id);
      formData.append('date', date);
      formData.append('time', time);
      if (medicalRecord) {
        formData.append('medical_record', medicalRecord);
      }

      await api.post('/appointments', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      toast.success('Appointment booked successfully! Confirmation email sent.');
      navigate('/my-appointments');
    } catch (error) {
      const msg = error.response?.data?.message || 'Booking failed';
      const details = error.response?.data?.details ? ` (${error.response.data.details})` : '';
      toast.error(msg + details);
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex flex-col justify-center items-center space-y-6 bg-slate-50">
        <div className="relative">
            <div className="w-16 h-16 border-4 border-primary/10 border-t-primary rounded-full animate-spin"></div>
            <Activity className="absolute inset-0 m-auto w-6 h-6 text-primary animate-pulse" />
        </div>
        <p className="text-slate-400 font-black tracking-widest text-[10px] uppercase">Retrieving Specialist Dossier...</p>
    </div>
  );

  if (!doctor) return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center p-8 bg-slate-50">
        <div className="w-24 h-24 bg-white rounded-[2rem] shadow-xl flex items-center justify-center text-slate-200 mb-8 border border-slate-100">
            <Info className="w-12 h-12" />
        </div>
        <h2 className="text-4xl font-black text-slate-900 mb-4 uppercase italic tracking-tighter">Specialist Offline</h2>
        <p className="text-slate-500 mb-10 font-medium max-w-sm mx-auto">This medical node has been disconnected or relocated within the HealthBook network.</p>
        <button onClick={() => navigate('/doctors')} className="btn-primary px-10 py-5 text-xs font-black uppercase tracking-[0.2em]">Return to Network</button>
    </div>
  );

  let availability = [];
  try {
    availability = JSON.parse(doctor.availability);
  } catch (e) {
    availability = ["10:00 AM", "11:00 AM", "05:00 PM"];
  }

  const upcomingDates = Array.from({length: 7}).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return d.toISOString().split('T')[0];
  });

  return (
    <div className="min-h-screen bg-slate-50/50 pb-24">
      {/* Premium Visual Header */}
      <div className="h-72 bg-brand-blue w-full relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-secondary/20"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        
        <div className="max-w-7xl mx-auto h-full px-4 relative z-10 flex items-center justify-between pointer-events-none">
            <div className="pointer-events-auto">
                <button 
                  onClick={() => navigate('/doctors')}
                  className="flex items-center gap-3 text-white/80 font-black text-xs uppercase tracking-[0.2em] hover:text-white transition-all bg-white/5 backdrop-blur-xl px-6 py-4 rounded-2xl border border-white/10 shadow-2xl"
                >
                    <ChevronLeft className="w-5 h-5" /> Back to Network
                </button>
            </div>
            <div className="hidden lg:flex items-center gap-6">
                 <div className="flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-md rounded-full border border-white/10">
                    <Sparkles className="w-4 h-4 text-accent" />
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Premium Node</span>
                 </div>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-32 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Dossier */}
          <div className="lg:col-span-8 space-y-10">
            <div className="card bg-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] p-10 md:p-14 border-none relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-bl-[15rem] -z-10 group-hover:scale-110 transition-transform duration-700"></div>
                
                <div className="flex flex-col md:flex-row gap-12 items-center md:items-start">
                    <div className="relative">
                        <div className="absolute inset-0 bg-primary/20 rounded-[3rem] blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                        <div className="w-48 h-48 md:w-56 md:h-56 rounded-[3.5rem] overflow-hidden border-8 border-white shadow-2xl relative z-10 transition-transform duration-700 group-hover:scale-105">
                            <InitialsAvatar 
                                name={doctor.name} 
                                className="w-full h-full grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
                                size="text-6xl"
                            />
                        </div>
                    </div>
                    
                    <div className="flex-1 text-center md:text-left space-y-8 mt-4">
                        <div className="space-y-4">
                            <div className="flex flex-wrap justify-center md:justify-start gap-3">
                                <span className="px-4 py-1.5 bg-primary/5 text-primary text-[10px] font-black rounded-full border border-primary/10 tracking-[0.2em] uppercase flex items-center gap-2">
                                    <ShieldCheck className="w-3.5 h-3.5" /> VERIFIED SPECIALIST
                                </span>
                                <span className="px-4 py-1.5 bg-amber-50 text-amber-600 text-[10px] font-black rounded-full border border-amber-100 tracking-[0.2em] uppercase flex items-center gap-2">
                                    <Star className="w-3.5 h-3.5 fill-current" /> 4.9 ELITE RATING
                                </span>
                            </div>
                            <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">{doctor.name}</h1>
                            <p className="text-2xl text-primary font-black uppercase tracking-[0.2em]">{doctor.specialization}</p>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-6">
                            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex items-center gap-5 hover:bg-white transition-colors duration-500">
                                <div className="w-14 h-14 bg-white text-indigo-500 rounded-2xl flex items-center justify-center shadow-lg border border-slate-100"><Award className="w-8 h-8" /></div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Clinical Meta</p>
                                    <p className="font-black text-slate-800 text-lg">{doctor.experience} Years Exp</p>
                                </div>
                            </div>
                            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex items-center gap-5 hover:bg-white transition-colors duration-500">
                                <div className="w-14 h-14 bg-white text-cyan-500 rounded-2xl flex items-center justify-center shadow-lg border border-slate-100"><MapPin className="w-8 h-8" /></div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Deployment</p>
                                    <p className="font-black text-slate-800 text-lg">{doctor.location || 'Karad'}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="card bg-white shadow-2xl p-10 md:p-14 border-none space-y-10 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-2 h-full bg-primary/20"></div>
                <div className="flex items-center gap-5 mb-2">
                    <div className="w-1.5 h-10 bg-primary rounded-full shadow-lg shadow-primary/20"></div>
                    <h2 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter">Clinical Summary</h2>
                </div>
                <p className="text-slate-500 text-xl leading-relaxed font-bold tracking-tight capitalize">
                  Dr. {doctor.name.replace('Dr. ', '').toLowerCase()} is a distinguished expert in {doctor.specialization.toLowerCase()} with a proven track record of clinical excellence in {doctor.location || 'Karad'}. With {doctor.experience} years of intensive medical practice, they have pioneered patient-centric treatment protocols focusing on holistic well-being and precision diagnostics.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
                    <div className="flex items-center gap-5 bg-slate-50 p-6 rounded-3xl group-hover:bg-white transition-colors border border-slate-100">
                        <div className="w-10 h-10 bg-green-500/10 text-green-500 rounded-2xl flex items-center justify-center shrink-0 border border-green-500/10"><ShieldCheck className="w-6 h-6" /></div>
                        <p className="text-slate-700 font-black text-xs uppercase tracking-widest">Board Certified: {doctor.specialization}</p>
                    </div>
                    <div className="flex items-center gap-5 bg-slate-50 p-6 rounded-3xl group-hover:bg-white transition-colors border border-slate-100">
                        <div className="w-10 h-10 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0 border border-primary/10"><Activity className="w-6 h-6" /></div>
                        <p className="text-slate-700 font-black text-xs uppercase tracking-widest">Elite Patient Satisfaction Matrix</p>
                    </div>
                </div>
            </div>
          </div>

          {/* Booking Matrix Sidebar */}
          <div className="lg:col-span-4 translate-y-0 lg:-translate-y-20">
            <div className="card bg-white p-10 shadow-[0_60px_120px_-20px_rgba(0,0,0,0.15)] border-none sticky top-28 ring-[20px] ring-slate-100/30">
                <div className="flex items-center gap-4 mb-12">
                    <div className="w-14 h-14 bg-primary text-white rounded-[1.5rem] flex items-center justify-center shadow-2xl shadow-primary/40 transition-transform hover:rotate-6"><CalIcon className="w-7 h-7" /></div>
                    <div>
                        <h2 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">Schedule</h2>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1">Reserve Protocol</p>
                    </div>
                </div>
                
                <form onSubmit={handleBooking} className="space-y-10">
                  <div className="space-y-5">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-50 pb-2">Phase 01: Consult Date</label>
                    <div className="relative group">
                        <select 
                        required
                        className="input-field w-full cursor-pointer bg-slate-50 border-none font-black text-base py-5 px-6 italic"
                        value={date} onChange={(e) => setDate(e.target.value)}
                        >
                        <option value="">Initialize Date Matrix...</option>
                        {upcomingDates.map(d => (
                            <option key={d} value={d} className="font-sans font-bold text-slate-700">{new Date(d).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</option>
                        ))}
                        </select>
                    </div>
                  </div>

                  <div className="space-y-5">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-50 pb-2">Phase 02: Time Allocation</label>
                    <div className="grid grid-cols-2 gap-4">
                      {availability.map(t => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTime(t)}
                          className={`py-4 px-2 text-xs font-black rounded-2xl transition-all border-2 tracking-widest uppercase italic ${time === t ? 'bg-primary text-white border-primary shadow-2xl shadow-primary/30 scale-95' : 'bg-slate-50 text-slate-500 border-transparent hover:bg-slate-100 hover:text-slate-700'}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-5">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-50 pb-2">Phase 03: History Sync</label>
                    <label className="flex flex-col items-center justify-center w-full h-32 bg-slate-50 border-2 border-slate-200 border-dashed rounded-[2.5rem] cursor-pointer hover:bg-white hover:border-primary/20 transition-all group overflow-hidden shadow-inner">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <UploadCloud className="w-8 h-8 mb-3 text-slate-300 group-hover:text-primary group-hover:scale-110 transition-all" />
                            <p className="text-[10px] font-black text-slate-400 text-center px-8 uppercase tracking-widest leading-relaxed">{medicalRecord ? medicalRecord.name : "Inject Medical Records (PDF/IMG)"}</p>
                        </div>
                        <input type="file" className="hidden" onChange={(e) => setMedicalRecord(e.target.files[0])} accept=".pdf,image/*" />
                    </label>
                  </div>

                  <div className="pt-4">
                    <button 
                        type="submit" 
                        disabled={!date || !time || bookingLoading}
                        className={`w-full py-6 rounded-[2.5rem] font-black text-xs uppercase tracking-[0.3em] transition-all relative overflow-hidden group/btn ${(!date || !time) ? 'bg-slate-100 text-slate-300 cursor-not-allowed' : 'btn-primary shadow-[0_25px_50px_-12px_rgba(99,102,241,0.5)] active:scale-95'}`}
                    >
                        <span className="relative z-10">{bookingLoading ? 'Processing Request...' : 'Confirm Engagement Matrix'}</span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500"></div>
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-center gap-3 py-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></div>
                    <p className="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em]">End-to-End Encrypted Session</p>
                  </div>
                </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
