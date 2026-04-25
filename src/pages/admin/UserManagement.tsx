import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'motion/react';
import { UserPlus, Shield, Phone, Lock, User, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';
import { apiClient } from '@/src/lib/api-client';

export function UserManagement() {
  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    password: '',
    role: 'woreda_admin',
    latitude: 9.033,
    longitude: 38.750,
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const queryClient = useQueryClient();

  const createAdminMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const res = await apiClient.post('/admin/create-admin', data);
      return res.data;
    },
    onSuccess: () => {
      setSuccess(true);
      setFormData({
        full_name: '',
        phone: '',
        password: '',
        role: 'woreda_admin',
        latitude: 9.033,
        longitude: 38.750,
      });
      setTimeout(() => setSuccess(false), 5000);
    },
    onError: (err: any) => {
      setError(err.response?.data?.message || 'Failed to create admin account. Check your permissions.');
      setTimeout(() => setError(''), 5000);
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createAdminMutation.mutate(formData);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white uppercase tracking-tight">Admin & Workforce</h1>
          <p className="text-slate-500 font-medium mt-1">Scale your jurisdiction by onboarding trusted regional and local administrators.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Guidelines */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Shield className="w-4 h-4 text-indigo-400" />
              Access Hierarchy
            </h3>
            <ul className="space-y-3">
              {[
                { r: 'Federal', d: 'Full system oversight' },
                { r: 'Regional', d: 'Regional data visibility' },
                { r: 'Zone', d: 'Multi-city coordination' },
                { r: 'Woreda', d: 'Local incident dispatch' }
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <div className="w-1 h-auto bg-slate-800 rounded-full" />
                  <div>
                    <p className="text-xs font-bold text-slate-300 uppercase">{item.r}</p>
                    <p className="text-[10px] text-slate-500 font-medium leading-relaxed">{item.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-indigo-600/10 border border-indigo-500/20 p-6 rounded-2xl">
             <div className="flex items-center gap-2 mb-2">
               <AlertCircle className="w-4 h-4 text-indigo-400" />
               <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-wide">Geo-Location Policy</h4>
             </div>
             <p className="text-[11px] text-indigo-200/60 leading-relaxed font-medium">
               New accounts are automatically bound to the administrative unit containing the specified coordinates. Ensure coordinates are accurate for correct data scoping.
             </p>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-2xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <UserPlus className="w-32 h-32 text-indigo-600" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 ml-1">
                  <User className="w-3 h-3" /> Full Identity Name
                </label>
                <input 
                  type="text" 
                  value={formData.full_name}
                  onChange={e => setFormData({ ...formData, full_name: e.target.value })}
                  placeholder="e.g. Dawit Gebre"
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 placeholder:text-slate-300 text-slate-700 font-medium focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none transition-all"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 ml-1">
                  <Phone className="w-3 h-3" /> Mobile Access Number
                </label>
                <input 
                  type="tel" 
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+251..."
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 placeholder:text-slate-300 text-slate-700 font-medium focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none transition-all"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 ml-1">
                  <Lock className="w-3 h-3" /> Credentials Access Key
                </label>
                <input 
                  type="password" 
                  value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Minimum 8 characters"
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 placeholder:text-slate-300 text-slate-700 font-medium focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none transition-all"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 ml-1">
                  <Shield className="w-3 h-3" /> Jurisdictional Role
                </label>
                <select 
                  value={formData.role}
                  onChange={e => setFormData({ ...formData, role: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-slate-700 font-bold focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none transition-all appearance-none cursor-pointer"
                >
                  <option value="regional_admin">REGION ADMIN</option>
                  <option value="zone_admin">ZONE ADMIN</option>
                  <option value="city_admin">CITY ADMIN</option>
                  <option value="woreda_admin">WOREDA ADMIN</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 ml-1">
                  <MapPin className="w-3 h-3" /> Reference Latitude
                </label>
                <input 
                  type="number" 
                  step="any"
                  value={formData.latitude}
                  onChange={e => setFormData({ ...formData, latitude: parseFloat(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-slate-700 font-mono focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none transition-all"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 ml-1">
                  <MapPin className="w-3 h-3" /> Reference Longitude
                </label>
                <input 
                  type="number" 
                  step="any"
                  value={formData.longitude}
                  onChange={e => setFormData({ ...formData, longitude: parseFloat(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-slate-700 font-mono focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none transition-all"
                  required
                />
              </div>
            </div>

            {success && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex items-center gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <p className="text-sm font-bold text-emerald-700">Account successfully deployed and authorized.</p>
              </motion.div>
            )}

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-rose-50 border border-rose-100 p-4 rounded-xl flex items-center gap-3"
              >
                <AlertCircle className="w-5 h-5 text-rose-600" />
                <p className="text-sm font-bold text-rose-700">{error}</p>
              </motion.div>
            )}

            <button
              type="submit"
              disabled={createAdminMutation.isPending}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-black uppercase tracking-widest rounded-2xl transition-all shadow-xl shadow-indigo-600/20 active:scale-[0.98] mt-4 flex items-center justify-center gap-2"
            >
              {createAdminMutation.isPending ? 'DEPLOYING ACCESS...' : (
                <>
                  <UserPlus className="w-4 h-4" /> ONBOARD ADMINISTRATOR
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
