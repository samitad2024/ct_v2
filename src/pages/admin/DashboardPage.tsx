import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/src/lib/api-client';
import { DashboardStats, Issue } from '@/src/types';
import { StatsCard } from '@/src/components/admin/StatsCard';
import { cn } from '@/src/lib/utils';
import { 
  AlertCircle, 
  Clock, 
  CheckCircle2, 
  BarChart3, 
  ArrowUpRight,
  Filter,
  Download
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { format } from 'date-fns';

export function DashboardPage() {
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const res = await apiClient.get('/admin/dashboard');
      return res.data.data as DashboardStats;
    }
  });

  const { data: issuesData, isLoading: issuesLoading } = useQuery({
    queryKey: ['recent-issues'],
    queryFn: async () => {
      const res = await apiClient.get('/admin/scoped-issues', {
        params: { limit: 5 }
      });
      const issues = res.data.issues || res.data.data || [];
      return (Array.isArray(issues) ? issues : []) as Issue[];
    }
  });

  const chartData = [
    { name: 'Mon', value: 400 },
    { name: 'Tue', value: 300 },
    { name: 'Wed', value: 600 },
    { name: 'Thu', value: 800 },
    { name: 'Fri', value: 500 },
    { name: 'Sat', value: 900 },
    { name: 'Sun', value: 1100 },
  ];

  if (statsLoading || issuesLoading) {
    return <div className="animate-pulse space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[1,2,3,4].map(i => <div key={i} className="h-32 bg-slate-200 rounded-2xl"></div>)}
      </div>
      <div className="h-96 bg-slate-200 rounded-2xl"></div>
    </div>;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Command Center</h1>
          <p className="text-slate-500 mt-1">Situational awareness and rapid response unit</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-bold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
            <Filter size={14} />
            Filters
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-500 text-white rounded-lg text-xs font-bold hover:bg-indigo-600 shadow-xl shadow-indigo-500/20 transition-all">
            <Download size={14} />
            Export Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard 
          title="Total Active Issues" 
          value={stats?.total || 0} 
          icon={<BarChart3 className="text-indigo-400 size-5" />} 
          trend={{ value: 12, isPositive: true }}
          delay={0.1}
        />
        <StatsCard 
          title="Pending Verification" 
          value={stats?.pending || 0} 
          icon={<AlertCircle className="text-rose-400 size-5" />} 
          trend={{ value: 5, isPositive: false }}
          delay={0.2}
        />
        <StatsCard 
          title="In Progress" 
          value={stats?.in_progress || 0} 
          icon={<Clock className="text-amber-400 size-5" />} 
          delay={0.3}
        />
        <StatsCard 
          title="Completed (24h)" 
          value={stats?.completed || 0} 
          icon={<CheckCircle2 className="text-emerald-400 size-5" />} 
          trend={{ value: 8, isPositive: true }}
          delay={0.4}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-xl overflow-hidden relative">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Incident Frequency</h3>
              <p className="text-[10px] text-slate-500 mt-1 font-mono uppercase tracking-widest">Resolution Telemetry</p>
            </div>
            <select className="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-[10px] font-bold text-slate-400 outline-none cursor-pointer">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 10}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 10}} dx={-10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#020617', borderRadius: '8px', border: '1px solid #1e293b', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontSize: '10px', color: '#e2e8f0' }}
                />
                <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Live Alerts</h3>
            <button className="text-indigo-400 text-[10px] font-bold hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {issuesData?.map((issue) => (
              <div key={issue.id} className="flex gap-4 items-start group cursor-pointer p-2 rounded-lg hover:bg-slate-800/50 transition-colors">
                 <div className={cn(
                   "w-2 h-2 rounded-full mt-2 shrink-0 shadow-[0_0_8px]",
                   issue.status === 'reported' ? "bg-rose-500 shadow-rose-500/50" : "bg-indigo-500 shadow-indigo-500/50"
                 )}></div>
                 <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-200 truncate uppercase tracking-tight">
                      {issue.title}
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5 truncate">{issue.address}</p>
                    <div className="flex items-center gap-2 mt-2">
                       <span className="text-[9px] font-black px-1.5 bg-slate-800 text-slate-400 rounded-lg uppercase tracking-widest border border-slate-700">
                         {issue.category}
                       </span>
                       <span className="text-[9px] text-slate-600 font-mono">
                         {format(new Date(issue.reported_at), 'HH:mm')}
                       </span>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
