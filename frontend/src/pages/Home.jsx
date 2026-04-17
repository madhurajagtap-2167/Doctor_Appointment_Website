import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Star, Shield, Zap, Heart } from 'lucide-react';
import InitialsAvatar from '../components/InitialsAvatar';

const Home = () => {
  return (
    <div className="w-full flex flex-col items-center">
      {/* Hero Section */}
    <section className="w-full max-w-7xl px-4 pt-10 pb-20 md:pt-14 md:pb-28 flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 text-center lg:text-left space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary font-bold rounded-full text-sm tracking-wide animate-fade-in">
            <Zap className="w-4 h-4" /> <span>TRUSTED BY 10,000+ PATIENTS</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
            Connecting You to <br />
            <span className="text-primary italic">Better Health.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Experience the future of healthcare. Book appointments with top-rated doctors in Karad instantly. Quality care is just a few clicks away.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4">
            <Link to="/doctors" className="btn-primary text-lg flex items-center justify-center gap-2 group">
              Find a Doctor <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/signup" className="btn-secondary text-lg flex items-center justify-center gap-2">
              Join as Patient
            </Link>
          </div>
          
          <div className="flex items-center justify-center lg:justify-start gap-4 pt-8">
            <div className="flex -space-x-3">
              {['Sarah J.', 'Michael C.', 'Priya M.', 'Rahul S.'].map((name, i) => (
                <InitialsAvatar key={i} name={name} className="w-10 h-10 rounded-full border-2 border-white" size="text-[10px]" />
              ))}
            </div>
            <div className="text-sm font-medium text-slate-500">
              <div className="flex text-amber-500 mb-0.5">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
              </div>
              <p><span className="text-slate-900 font-bold">4.9/5</span> from 2,000+ reviews</p>
            </div>
          </div>
        </div>
        
        <div className="flex-1 relative w-full max-w-2xl lg:max-w-none">
          <div className="relative animate-float">
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-[2.5rem] blur-2xl -z-10"></div>
            <img 
              src="/hero-doctor.png" 
              alt="Healthcare Professional" 
              className="rounded-[2.5rem] shadow-2xl object-cover w-full h-[550px]"
            />
            
            {/* Floating Stats Card */}
            <div className="absolute -bottom-8 -left-8 glass-card p-6 rounded-2xl shadow-2xl hidden md:flex items-center gap-4 animate-bounce hover:animate-none" style={{animationDuration: '3s'}}>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                <CheckCircle className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Fast Booking</p>
                <p className="text-lg font-extrabold text-slate-800">100% Guaranteed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar / Partners */}
      <section className="w-full bg-white border-y border-slate-100 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">Our Trusted Healthcare Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-40 grayscale transition-all hover:grayscale-0 hover:opacity-100">
             <span className="text-xl font-black italic tracking-tighter text-slate-900">KRISHNA HOSPITAL</span>
             <span className="text-xl font-black italic tracking-tighter text-slate-900">SAHYADRI CARE</span>
             <span className="text-xl font-black italic tracking-tighter text-slate-900">KARAD CLINICS</span>
             <span className="text-xl font-black italic tracking-tighter text-slate-900">MEDPLUS LOCAL</span>
          </div>
        </div>
      </section>

      {/* Services / Why Choose Us */}
      <section className="w-full max-w-7xl px-4 py-24">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900">Why thousands Trust HealthBook</h2>
          <p className="text-lg text-slate-500">We prioritize your health by providing a seamless, reliable, and secure platform for all your medical needs.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card p-8 group">
            <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 border border-indigo-100 group-hover:scale-110 transition-transform shadow-inner">
              <Shield className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-slate-900">Strictly Verified</h3>
            <p className="text-slate-500 leading-relaxed text-lg">Every doctor on our platform undergoes a rigorous 5-step verification process to ensure the highest standards of care.</p>
          </div>
          
          <div className="card p-8 group">
            <div className="w-14 h-14 bg-cyan-50 text-cyan-600 rounded-2xl flex items-center justify-center mb-6 border border-cyan-100 group-hover:scale-110 transition-transform shadow-inner">
              <Zap className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-slate-900">Instant Booking</h3>
            <p className="text-slate-500 leading-relaxed text-lg">No more waiting in long queues. Choose a slot, confirm your appointment, and get notified instantly via email.</p>
          </div>
          
          <div className="card p-8 group">
            <div className="w-14 h-14 bg-pink-50 text-pink-600 rounded-2xl flex items-center justify-center mb-6 border border-pink-100 group-hover:scale-110 transition-transform shadow-inner">
              <Heart className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-slate-900">Compassionate Care</h3>
            <p className="text-slate-500 leading-relaxed text-lg">Our doctors are not just specialists, but individuals committed to your well-being with empathy and respect.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="w-full bg-slate-900 py-24 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-black">Voice of Our Patients</h2>
            <p className="text-slate-400 text-lg">Real experiences from people who chose HealthBook.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Rahul S.", text: "Best platform in Karad. Found a great dermatologist and booked within minutes!" },
              { name: "Priya M.", text: "The medical record upload feature is a lifesaver. Doctor had all my history ready." },
              { name: "Amit K.", text: "Professional, fast, and very reliable. The email reminders are very helpful." }
            ].map((t, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:border-white/20 transition-all">
                <div className="flex text-amber-400 mb-6">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-xl text-slate-200 mb-8 font-medium italic leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full"></div>
                  <span className="font-bold">{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="w-full max-w-5xl px-4 py-24">
        <div className="bg-gradient-to-br from-primary to-indigo-800 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-primary/40">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
           <div className="relative z-10 space-y-8">
             <h2 className="text-4xl md:text-6xl font-black">Ready for Better Care?</h2>
             <p className="text-xl text-indigo-100 max-w-2xl mx-auto">Join thousands of patients in Karad who have simplified their healthcare journey with HealthBook.</p>
             <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
               <Link to="/signup" className="bg-white text-primary hover:bg-slate-50 font-black py-4 px-10 rounded-2xl text-lg shadow-xl shadow-black/20 transition-all active:scale-95">
                 Create Free Account
               </Link>
               <Link to="/doctors" className="bg-transparent text-white border-2 border-white/30 hover:bg-white/10 font-black py-4 px-10 rounded-2xl text-lg transition-all active:scale-95">
                 View Doctors List
               </Link>
             </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
