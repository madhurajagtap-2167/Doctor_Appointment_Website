import React from 'react';
import { Link } from 'react-router-dom';
import { Award, MapPin, Star, ArrowRight, UserCheck, Stethoscope, Briefcase } from 'lucide-react';
import InitialsAvatar from './InitialsAvatar';

const DoctorCard = ({ doctor }) => {
  return (
    <div className="group relative flex flex-col bg-white rounded-[2.5rem] border border-slate-100 transition-all duration-700 hover:shadow-[0_40px_80px_-20px_rgba(79,70,229,0.15)] hover:border-primary/20 hover:-translate-y-3 overflow-hidden shadow-2xl shadow-slate-200/50">
      {/* Visual Accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-[5rem] -z-10 group-hover:bg-primary/5 transition-colors duration-700"></div>
      
      {/* Header Info */}
      <div className="p-8 pb-4 flex justify-between items-start">
        <div className="flex flex-col gap-1">
            <div className="px-3 py-1 bg-green-50 text-green-600 text-[10px] font-black rounded-full border border-green-100 flex items-center gap-1.5 w-fit">
                <UserCheck className="w-3 h-3" /> VERIFIED
            </div>
            {doctor.rating > 4.5 && (
                <div className="px-3 py-1 bg-amber-50 text-amber-600 text-[10px] font-black rounded-full border border-amber-100 flex items-center gap-1.5 w-fit mt-1">
                    <Star className="w-3 h-3 fill-current" /> TOP SPECIALIST
                </div>
            )}
        </div>
        <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-inner">
            <Stethoscope className="w-6 h-6" />
        </div>
      </div>

      {/* Main Identity */}
      <div className="px-8 pb-8 flex flex-col items-center">
        <div className="relative mb-8 group-hover:scale-105 transition-transform duration-700">
            <div className="absolute inset-0 bg-primary/20 rounded-[2.5rem] blur-2xl group-hover:blur-3xl opacity-0 group-hover:opacity-100 transition-all"></div>
            <div className="w-28 h-28 rounded-[2rem] overflow-hidden ring-4 ring-white shadow-2xl relative z-10 border border-slate-100">
                <InitialsAvatar 
                    name={doctor.name} 
                    className="w-full h-full grayscale-[0.2] transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                    size="text-4xl"
                />
            </div>
        </div>

        <div className="text-center space-y-3">
            <h3 className="text-xl font-black text-slate-900 group-hover:text-primary transition-colors tracking-tight leading-none uppercase italic">{doctor.name}</h3>
            <p className="text-primary font-black text-[10px] uppercase tracking-[0.2em]">{doctor.specialization}</p>
            
            <div className="grid grid-cols-2 gap-3 pt-4">
                <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                    <Briefcase className="w-3.5 h-3.5 text-secondary" />
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{doctor.experience} Yrs</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                    <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest truncate">{doctor.location || 'Karad'}</span>
                </div>
            </div>
        </div>
      </div>

      {/* Footer / Action */}
      <div className="p-8 pt-0 mt-auto">
        <Link 
          to={`/doctors/${doctor.id}`} 
          className="btn-primary w-full py-5 text-xs font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-xl group/btn"
        >
          Book Appointment 
          <ArrowRight className="w-4 h-4 translate-x-0 group-hover/btn:translate-x-2 transition-transform duration-500" />
        </Link>
      </div>
    </div>
  );
};

export default DoctorCard;
