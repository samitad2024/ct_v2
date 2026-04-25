import { useState, FormEvent } from 'react';
import { useAuth } from '@/src/components/providers/AuthProvider';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '@/src/lib/api-client';
import { ShieldCheck, Phone, Lock, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export function LoginPage() {
  const [phone, setPhone] = useState('+251911111111');
  const [password, setPassword] = useState('Admin123');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      const sanitizedPhone = phone.replace(/\s+/g, '');
      const res = await apiClient.post('/auth/login', { phone: sanitizedPhone, password });
      
      login(res.data.accessToken, res.data.user);
      if (res.data.user.role === 'technician') {
        navigate('/admin/tasks');
      } else {
        navigate('/admin/dashboard');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || `Login failed. Please verify credentials or check server status.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen w-full flex bg-slate-950 font-sans selection:bg-blue-500/30 overflow-hidden">
      {/* Visual Side */}
      <div className="hidden lg:flex flex-1 relative items-center justify-center p-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#1e293b_0%,#020617_100%)]"></div>
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 max-w-xl"
        >
          <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mb-10 shadow-2xl shadow-blue-600/40 rotate-3">
             <ShieldCheck size={40} className="text-white" />
          </div>
          <h1 className="text-6xl font-black text-white tracking-tighter leading-none">
            NATIONAL <span className="text-blue-500">CIVIC</span> INTELLIGENCE
          </h1>
          <p className="mt-8 text-xl text-slate-400 font-medium leading-relaxed">
            The multi-tier monitoring platform for Ethiopia's public infrastructure. 
            Empowering officials with geospatial insights and real-time response capabilities.
          </p>
          
          <div className="mt-12 flex gap-4">
             <div className="px-6 py-3 bg-slate-900/50 backdrop-blur border border-slate-800 rounded-2xl">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Status</p>
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                   <span className="text-sm font-bold text-white uppercase tracking-tight">System Online</span>
                </div>
             </div>
             <div className="px-6 py-3 bg-slate-900/50 backdrop-blur border border-slate-800 rounded-2xl">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Coverage</p>
                <span className="text-sm font-bold text-white uppercase tracking-tight text-blue-400">Federal Level</span>
             </div>
          </div>
        </motion.div>

        {/* Decorative Grid */}
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full"></div>
      </div>

      {/* Form Side */}
      <div className="w-full lg:w-[500px] bg-white flex flex-col justify-center p-8 md:p-16 z-20">
        <div className="max-w-sm mx-auto w-full">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-slate-900 tracking-tight">Admin Gateway</h2>
            <p className="text-slate-500 mt-2">Enter credentials to access your jurisdiction's dashboard.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }}
                className="p-4 bg-rose-50 border border-rose-100 text-rose-600 text-sm font-bold rounded-2xl flex items-center gap-3"
              >
                <div className="w-1 h-1 bg-rose-600 rounded-full"></div>
                {error}
              </motion.div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center text-slate-400 group-focus-within:text-blue-600 transition-colors">
                   <Phone size={18} />
                </div>
                <input 
                  type="tel" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:bg-white outline-none transition-all text-slate-900 font-semibold"
                  placeholder="+251 912 34 56 78"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Secure Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center text-slate-400 group-focus-within:text-blue-600 transition-colors">
                   <Lock size={18} />
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:bg-white outline-none transition-all text-slate-900 font-semibold"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-slate-900/10 flex items-center justify-center gap-3 active:scale-[0.98] transition-all"
            >
              {isLoading ? (
                <div className="size-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  SIGN IN TO PORTAL
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-slate-100 flex justify-between items-center">
            <p className="text-xs text-slate-400 font-medium tracking-tight">Need assistance? <a href="#" className="text-blue-600 font-bold hover:underline">Support Hub</a></p>
            <div className="flex gap-4">
               <span className="text-[10px] font-black text-slate-300 uppercase letter tracking-tighter">v1.2.0-PROD</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
