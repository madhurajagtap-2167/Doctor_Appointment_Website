import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import DoctorsListing from './pages/DoctorsListing';
import DoctorProfile from './pages/DoctorProfile';
import MyAppointments from './pages/MyAppointments';
import DoctorDashboard from './pages/DoctorDashboard';
import AdminDashboard from './pages/AdminDashboard';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Activity } from 'lucide-react';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-slate-50">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/doctors" element={<DoctorsListing />} />
              <Route path="/doctors/:id" element={<DoctorProfile />} />
              
              <Route path="/my-appointments" element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <MyAppointments />
                </ProtectedRoute>
              } />
              
              <Route path="/doctor-dashboard" element={
                <ProtectedRoute allowedRoles={['doctor']}>
                  <DoctorDashboard />
                </ProtectedRoute>
              } />
              
              <Route path="/admin" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
            </Routes>
          </main>
          <footer className="bg-slate-950 text-slate-500 py-24 border-t border-slate-900 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-30"></div>
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-16 relative z-10">
              <div className="space-y-8 col-span-1 md:col-span-1">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 shadow-2xl">
                    <img src="/logo.png" alt="Logo" className="w-7 h-7 object-contain grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
                  </div>
                  <span className="font-black text-2xl tracking-tighter text-white uppercase italic leading-none">Health<span className="text-primary">Book</span></span>
                </div>
                <p className="text-xs font-bold leading-relaxed tracking-tight uppercase opacity-60">
                  The ultimate medical node orchestrator. Connecting patients with high-fidelity specialist care through advanced network protocols. 
                </p>
                <div className="flex gap-4">
                   {[1,2,3,4].map(i => (
                     <div key={i} className="w-10 h-10 bg-white/5 rounded-xl border border-white/5 flex items-center justify-center hover:bg-primary/20 hover:border-primary/20 transition-all cursor-pointer">
                        <Activity className="w-4 h-4" />
                     </div>
                   ))}
                </div>
              </div>
              
              <div className="space-y-8">
                 <h4 className="text-white font-black uppercase tracking-[0.2em] text-[10px] flex items-center gap-3">
                    <div className="w-1 h-3 bg-primary rounded-full"></div> Core Directives
                 </h4>
                 <ul className="space-y-4 text-[10px] font-black uppercase tracking-[0.1em]">
                   <li><Link to="/" className="hover:text-white transition-colors flex items-center gap-2 group"><div className="w-1 h-1 bg-slate-800 rounded-full group-hover:bg-primary"></div> Network Overview</Link></li>
                   <li><Link to="/doctors" className="hover:text-white transition-colors flex items-center gap-2 group"><div className="w-1 h-1 bg-slate-800 rounded-full group-hover:bg-primary"></div> Specialist Matrix</Link></li>
                   <li><Link to="/signup" className="hover:text-white transition-colors flex items-center gap-2 group"><div className="w-1 h-1 bg-slate-800 rounded-full group-hover:bg-primary"></div> Node Enrollment</Link></li>
                 </ul>
              </div>

              <div className="space-y-8">
                 <h4 className="text-white font-black uppercase tracking-[0.2em] text-[10px] flex items-center gap-3">
                    <div className="w-1 h-3 bg-secondary rounded-full"></div> Security Layer
                 </h4>
                 <ul className="space-y-4 text-[10px] font-black uppercase tracking-[0.1em]">
                   <li><span className="hover:text-white transition-colors cursor-pointer flex items-center gap-2 group"><div className="w-1 h-1 bg-slate-800 rounded-full group-hover:bg-secondary"></div> Privacy Protocol</span></li>
                   <li><span className="hover:text-white transition-colors cursor-pointer flex items-center gap-2 group"><div className="w-1 h-1 bg-slate-800 rounded-full group-hover:bg-secondary"></div> Service Terms</span></li>
                   <li><span className="hover:text-white transition-colors cursor-pointer flex items-center gap-2 group"><div className="w-1 h-1 bg-slate-800 rounded-full group-hover:bg-secondary"></div> AES-256 Auth</span></li>
                 </ul>
              </div>

              <div className="space-y-8">
                 <h4 className="text-white font-black uppercase tracking-[0.2em] text-[10px] flex items-center gap-3">
                    <div className="w-1 h-3 bg-green-500 rounded-full"></div> Deployment
                 </h4>
                 <div className="bg-white/5 p-6 rounded-3xl border border-white/5 space-y-4">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">Regional Hub</p>
                    <p className="text-xs font-bold text-white uppercase italic">Karad Metropolitan Area, Maharashtra</p>
                    <div className="flex items-center gap-3 pt-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-[9px] font-black text-slate-500 uppercase">Nodes Operational</span>
                    </div>
                 </div>
              </div>
            </div>
            
            <div className="max-w-7xl mx-auto px-4 mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] font-black uppercase tracking-[0.3em] opacity-40">
               <p>&copy; {new Date().getFullYear()} HealthBook Nexus Enterprise. All rights reserved.</p>
               <p className="flex items-center gap-3">Design System v2.0 <div className="w-1 h-1 bg-white rounded-full"></div> Precision Engineered</p>
            </div>
          </footer>
        </div>
        <ToastContainer position="bottom-right" />
      </Router>
    </AuthProvider>
  );
}

export default App;
