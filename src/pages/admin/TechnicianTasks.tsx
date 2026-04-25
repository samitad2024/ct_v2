import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'motion/react';
import { CheckCircle2, Play, Circle, Clock, MapPin, AlertCircle, RefreshCw } from 'lucide-react';
import { apiClient } from '@/src/lib/api-client';

interface Task {
  id: string;
  status: 'pending' | 'accepted' | 'in_progress' | 'completed';
  issue_id: string;
  title: string;
  category: string;
  address: string;
  created_at: string;
}

export function TechnicianTasks() {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<'unfinished' | 'finished' | 'all'>('unfinished');

  const { data: tasks, isLoading } = useQuery({
    queryKey: ['technician-tasks', filter],
    queryFn: async () => {
      const endpoint = filter === 'all' ? '/technician/tasks' : `/technician/tasks/${filter}`;
      const res = await apiClient.get(endpoint);
      return res.data.data as Task[];
    }
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ taskId, action }: { taskId: string, action: 'accept' | 'start' | 'complete' }) => {
      const res = await apiClient.post(`/technician/tasks/${taskId}/${action}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['technician-tasks'] });
    }
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white uppercase tracking-tight">Field Operations</h1>
          <p className="text-slate-500 font-medium mt-1">Manage your active repair assignments and update incident status.</p>
        </div>

        <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
          {(['unfinished', 'finished', 'all'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                filter === t ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          Array(6).fill(0).map((_, i) => (
            <div key={i} className="h-48 bg-slate-900 border border-slate-800 rounded-2xl animate-pulse" />
          ))
        ) : tasks?.length === 0 ? (
          <div className="col-span-full py-20 text-center bg-slate-900/50 rounded-3xl border border-dashed border-slate-800">
            <RefreshCw className="w-10 h-10 text-slate-700 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-400 uppercase tracking-tight">No tasks currently assigned</h3>
            <p className="text-sm text-slate-600 mt-1">Assignments will appear here once dispatched by system admins.</p>
          </div>
        ) : tasks?.map((task) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all shadow-xl hover:shadow-indigo-500/5"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-400 text-[10px] font-bold uppercase tracking-widest border border-slate-700">
                {task.category}
              </span>
              <div className={`p-1.5 rounded-lg ${
                task.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400' :
                task.status === 'in_progress' ? 'bg-amber-500/10 text-amber-400' :
                'bg-blue-500/10 text-blue-400'
              }`}>
                {task.status === 'completed' ? <CheckCircle2 size={16} /> :
                 task.status === 'in_progress' ? <Play size={16} /> :
                 <Circle size={16} />}
              </div>
            </div>

            <h3 className="text-lg font-bold text-white uppercase tracking-tight mb-2 group-hover:text-indigo-400 transition-colors">
              {task.title}
            </h3>

            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-2">
                <MapPin size={14} className="text-slate-500 mt-0.5" />
                <p className="text-xs text-slate-400 font-medium leading-relaxed">{task.address}</p>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
                <Clock size={12} />
                {new Date(task.created_at).toLocaleDateString()} at {new Date(task.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex gap-2">
              {task.status === 'pending' && (
                <button
                  onClick={() => updateStatusMutation.mutate({ taskId: task.id, action: 'accept' })}
                  disabled={updateStatusMutation.isPending}
                  className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-indigo-600/20"
                >
                  Accept Task
                </button>
              )}
              {task.status === 'accepted' && (
                <button
                  onClick={() => updateStatusMutation.mutate({ taskId: task.id, action: 'start' })}
                  disabled={updateStatusMutation.isPending}
                  className="flex-1 py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-amber-600/20"
                >
                  Start Work
                </button>
              )}
              {task.status === 'in_progress' && (
                <button
                  onClick={() => updateStatusMutation.mutate({ taskId: task.id, action: 'complete' })}
                  disabled={updateStatusMutation.isPending}
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-emerald-600/20"
                >
                  Complete Task
                </button>
              )}
              {task.status === 'completed' && (
                <div className="flex-1 py-2.5 bg-slate-800 text-slate-500 text-[10px] font-bold uppercase tracking-widest rounded-xl text-center border border-slate-700">
                  Resolution Recorded
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
