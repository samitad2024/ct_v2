import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/src/lib/api-client';
import { Issue } from '@/src/types';
import IssueMap from '@/src/components/admin/IssueMap';
import { Filter, Layers, Navigation } from 'lucide-react';
import { useState } from 'react';

export function MapPage() {
  const [filter, setFilter] = useState({ category: '', status: '' });

  const { data: issues, isLoading } = useQuery({
    queryKey: ['scoped-issues-map', filter],
    queryFn: async () => {
      const res = await apiClient.get('/admin/scoped-issues', {
        params: { ...filter, limit: 100 }
      });
      const issues = res.data.issues || res.data.data || [];
      return (Array.isArray(issues) ? issues : []) as Issue[];
    }
  });

  return (
    <div className="h-[calc(100vh-10rem)] flex flex-col gap-4 animate-in zoom-in duration-700">
      <div className="flex justify-between items-center bg-slate-900 p-4 rounded-xl border border-slate-800 shadow-xl">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-slate-500" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Map Filters</span>
          </div>
          
          <select 
            onChange={(e) => setFilter(prev => ({ ...prev, category: e.target.value }))}
            className="text-[10px] font-bold border border-slate-800 bg-slate-950 rounded px-3 py-1.5 text-slate-400 outline-none hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <option value="">Categories: All</option>
            <option value="electricity">Electricity</option>
            <option value="water">Water</option>
            <option value="road">Road</option>
          </select>

          <select 
            onChange={(e) => setFilter(prev => ({ ...prev, status: e.target.value }))}
            className="text-[10px] font-bold border border-slate-800 bg-slate-950 rounded px-3 py-1.5 text-slate-400 outline-none hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <option value="">Status: All</option>
            <option value="reported">Reported</option>
            <option value="verified">Verified</option>
            <option value="assigned">Assigned</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-2 border border-slate-800 rounded bg-slate-950 text-slate-500 hover:text-white transition-colors group">
            <Layers size={14} className="group-hover:scale-110 transition-transform" />
          </button>
          <button className="p-2 border border-slate-800 rounded bg-slate-950 text-slate-500 hover:text-white transition-colors group">
            <Navigation size={14} className="group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>

      <div className="flex-1 relative border border-slate-800 rounded-xl overflow-hidden shadow-inner bg-slate-900">
        {isLoading ? (
          <div className="h-full w-full bg-slate-950/50 animate-pulse flex items-center justify-center">
             <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Streaming Geospatial Data...</p>
          </div>
        ) : (
          <IssueMap issues={issues || []} />
        )}

        <div className="absolute top-4 right-4 z-[999] bg-slate-950/80 backdrop-blur-md p-4 rounded-xl shadow-2xl border border-slate-800 space-y-3">
          <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Legend</h4>
          <div className="space-y-2">
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-rose-500 rounded-full shadow-[0_0_8px_rgba(244,63,94,0.5)]"></div>
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-tight">Active Hazards</span>
             </div>
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full shadow-[0_0_8px_rgba(245,158,11,0.5)]"></div>
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-tight">Field Repairs</span>
             </div>
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-tight">Resolved Sites</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
