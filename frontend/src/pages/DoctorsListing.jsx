import React, { useState, useEffect } from 'react';
import api from '../api';
import DoctorCard from '../components/DoctorCard';
import { Search, Filter, Stethoscope, ChevronDown, Sparkles, Activity } from 'lucide-react';
import { toast } from 'react-toastify';

const DoctorsListing = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [specialization, setSpecialization] = useState('');

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      let query = '?';
      if (search) query += `search=${search}&`;
      if (specialization) query += `specialization=${specialization}`;
      
      const { data } = await api.get(`/doctors${query}`);
      setDoctors(data);
    } catch (error) {
      toast.error('Failed to fetch doctors');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchDoctors();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [search, specialization]);

  const specialties = [
    '', 'Cardiologist', 'Dentist', 'Dermatologist', 'Gynecologist', 
    'Orthopedic', 'Pediatrician', 'Neurologist', 'Psychiatrist', 
    'General Physician', 'ENT Specialist', 'Urologist', 'Ophthalmologist', 
    'Oncologist', 'Endocrinologist', 'Gastroenterologist'
  ];

  return (
    <div className="w-full flex flex-col items-center min-h-screen bg-slate-50/50 pb-24">
      {/* Premium Header Section */}
      <div className="w-full bg-brand-blue py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-secondary/20"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"></div>
        
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-8 relative z-10">
          <div className="w-20 h-20 bg-white/5 backdrop-blur-xl border border-white/10 text-primary rounded-[2rem] flex items-center justify-center transform -rotate-6 shadow-2xl transition-transform hover:rotate-0 duration-500">
            <Stethoscope className="w-10 h-10" />
          </div>
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase italic leading-none">
              Specialist <span className="text-secondary">Network</span>
            </h1>
            <p className="text-slate-400 max-w-2xl text-xl font-bold tracking-tight mx-auto">
              Access the region's most advanced medical minds. Filter by expertise or search to begin your <span className="text-white">HealthBook</span> journey.
            </p>
          </div>
          <div className="flex items-center gap-6 pt-4">
             <div className="flex items-center gap-2 px-5 py-2 bg-white/5 backdrop-blur-md rounded-full border border-white/10">
                <Sparkles className="w-4 h-4 text-accent" />
                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Verified Nodes</span>
             </div>
             <div className="flex items-center gap-2 px-5 py-2 bg-white/5 backdrop-blur-md rounded-full border border-white/10">
                <Activity className="w-4 h-4 text-green-400" />
                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Live Sync</span>
             </div>
          </div>
        </div>
      </div>

      {/* Filter Section - Floating Glass Layout */}
      <div className="w-full max-w-7xl px-4 -mt-12 relative z-20">
        <div className="glass-card bg-white/80 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl p-8 md:p-10 flex flex-col lg:flex-row gap-8 border border-white/40 ring-1 ring-black/5">
          <div className="flex-1 relative group">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors flex items-center gap-3">
                <Search className="w-6 h-6" />
                <div className="w-px h-6 bg-slate-200"></div>
            </div>
            <input 
              type="text" 
              placeholder="Search by specialist name..." 
              className="input-field w-full pl-20 pr-8 py-5 text-lg font-bold"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="w-full lg:w-80 relative group">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors flex items-center gap-3">
                <Filter className="w-6 h-6" />
                <div className="w-px h-6 bg-slate-200"></div>
            </div>
            <select 
              className="input-field w-full pl-20 pr-12 py-5 text-lg font-bold appearance-none cursor-pointer"
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
            >
              <option value="">Expertise Level</option>
              {specialties.filter(Boolean).map(spec => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </select>
            <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-300 group-hover:text-primary transition-colors">
                <ChevronDown className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-7xl px-4 py-20">
        {loading ? (
          <div className="flex flex-col justify-center items-center py-40 space-y-8">
            <div className="relative">
                <div className="w-20 h-20 border-4 border-slate-200 border-t-primary rounded-full animate-spin"></div>
                <Activity className="absolute inset-0 m-auto w-8 h-8 text-primary animate-pulse" />
            </div>
            <p className="text-slate-400 font-black uppercase tracking-[0.3em] text-xs">Synchronizing Provider Database...</p>
          </div>
        ) : doctors.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
            {doctors.map(doctor => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-white rounded-[4rem] border-2 border-dashed border-slate-100 shadow-inner group">
            <div className="w-28 h-28 bg-slate-50 text-slate-200 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 group-hover:bg-primary/5 group-hover:text-primary transition-all duration-700">
                <Search className="w-14 h-14" />
            </div>
            <h3 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter uppercase italic leading-none">No Results Found</h3>
            <p className="text-slate-500 font-bold text-lg mb-12 max-w-md mx-auto leading-relaxed">We were unable to locate any specialists matching your current filter parameters. Try expanding your search radius.</p>
            <button 
              onClick={() => {setSearch(''); setSpecialization('');}}
              className="btn-primary px-10 py-5 text-xs font-black uppercase tracking-[0.2em]"
            >
              Reset Search Matrix
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorsListing;
