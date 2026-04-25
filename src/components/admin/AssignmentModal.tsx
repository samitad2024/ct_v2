import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/src/lib/api-client';
import { Technician } from '@/src/types';
import { motion, AnimatePresence } from 'motion/react';
import { X, UserPlus, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';

interface AssignmentModalProps {
  issueId: string;
  issueTitle: string;
  isOpen: boolean;
  onClose: () => void;
}

export function AssignmentModal({ issueId, issueTitle, isOpen, onClose }: AssignmentModalProps) {
  const queryClient = useQueryClient();
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  const { data: technicians, isLoading } = useQuery({
    queryKey: ['technicians'],
    queryFn: async () => {
      const res = await apiClient.get('/admin/technicians');
      const data = res.data.data || res.data.technicians || [];
      return (Array.isArray(data) ? data : []) as Technician[];
    },
    enabled: isOpen
  });

  const assignMutation = useMutation({
    mutationFn: async (technicianId: string) => {
      await apiClient.post(`/admin/issues/${issueId}/assign`, { technicianId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['scoped-issues'] });
      queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
      onClose();
    }
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm bg-slate-900 rounded-xl shadow-2xl z-[101] border border-slate-800 overflow-hidden"
          >
            <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-950/20">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Dispatch Unit</h3>
                <p className="text-[10px] text-slate-500 mt-1 truncate max-w-[200px] font-mono">{issueTitle}</p>
              </div>
              <button 
                onClick={onClose}
                className="p-1 hover:bg-slate-800 rounded text-slate-500 hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-4 max-h-[300px] overflow-y-auto space-y-2">
              {isLoading ? (
                <div className="space-y-2">
                  {[1,2,3].map(i => <div key={i} className="h-16 bg-slate-800/50 animate-pulse rounded-lg"></div>)}
                </div>
              ) : (
                technicians?.map(tech => (
                  <div 
                    key={tech.id}
                    onClick={() => setSelectedTech(tech.id)}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-lg border transition-all cursor-pointer",
                      selectedTech === tech.id 
                        ? "border-indigo-500 bg-indigo-500/10" 
                        : "border-slate-800 bg-slate-950/50 hover:bg-slate-800"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-slate-800 rounded flex items-center justify-center text-slate-400">
                        <UserPlus size={16} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-200">{tech.full_name}</p>
                        <p className="text-[9px] text-slate-500 font-mono mt-0.5">{tech.phone}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                       <span className={cn(
                         "text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-tighter",
                         tech.active_assignments > 2 ? "bg-rose-500/10 text-rose-500" : "bg-emerald-500/10 text-emerald-500"
                       )}>
                         {tech.active_assignments} Load
                       </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-4 bg-slate-950/40 border-t border-slate-800">
              <button 
                disabled={!selectedTech || assignMutation.isPending}
                onClick={() => selectedTech && assignMutation.mutate(selectedTech)}
                className="w-full py-3 bg-indigo-500 text-white rounded-lg text-xs font-bold hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/10 flex items-center justify-center gap-2 transition-all"
              >
                {assignMutation.isPending ? (
                  <div className="size-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <CheckCircle size={14} />
                    Confirm Deployment
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
