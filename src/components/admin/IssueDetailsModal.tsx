import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Calendar, User, Tag, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { apiClient } from '@/src/lib/api-client';
import { Issue } from '@/src/types/index';

interface IssueDetailsModalProps {
  issueId: string | null;
  onClose: () => void;
}

export function IssueDetailsModal({ issueId, onClose }: IssueDetailsModalProps) {
  const { data: issue, isLoading } = useQuery({
    queryKey: ['issue', issueId],
    queryFn: async () => {
      const res = await apiClient.get(`/issues/${issueId}`);
      return res.data.data as Issue;
    },
    enabled: !!issueId
  });

  if (!issueId) return null;

  return (
    <AnimatePresence>
      {issueId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden overflow-y-auto max-h-[90vh]"
          >
            <div className="sticky top-0 bg-white border-b border-slate-100 p-4 flex items-center justify-between z-10">
              <h2 className="text-xl font-bold text-slate-900">Issue Details</h2>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                id="close-details-btn"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            {isLoading ? (
              <div className="p-12 flex flex-col items-center justify-center">
                <div className="w-10 h-10 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin mb-4" />
                <p className="text-slate-500">Loading details...</p>
              </div>
            ) : issue ? (
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column: Image & Basic Info */}
                  <div className="space-y-4">
                    {issue.image_url ? (
                      <div className="aspect-video w-full rounded-xl bg-slate-100 overflow-hidden">
                        <img 
                          src={issue.image_url} 
                          alt={issue.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ) : (
                      <div className="aspect-video w-full rounded-xl bg-slate-50 flex flex-col items-center justify-center border-2 border-dashed border-slate-200">
                        <AlertCircle className="w-8 h-8 text-slate-300 mb-2" />
                        <p className="text-sm text-slate-400 font-medium">No Image Provided</p>
                      </div>
                    )}
                    
                    <div>
                      <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">{issue.title}</h3>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                          issue.status === 'resolved' ? 'bg-emerald-100 text-emerald-700' :
                          issue.status === 'in_progress' ? 'bg-amber-100 text-amber-700' :
                          'bg-indigo-100 text-indigo-700'
                        }`}>
                          {issue.status}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wider">
                          {issue.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Metadata */}
                  <div className="space-y-4">
                    <div className="bg-slate-50 p-4 rounded-xl space-y-4 border border-slate-100">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-indigo-600 shrink-0" />
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase">Location</p>
                          <p className="text-sm font-medium text-slate-700">{issue.address}</p>
                          <p className="text-[10px] text-slate-400 font-mono mt-0.5">{issue.latitude?.toFixed(4)}, {issue.longitude?.toFixed(4)}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Calendar className="w-5 h-5 text-indigo-600 shrink-0" />
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase">Reported At</p>
                          <p className="text-sm font-medium text-slate-700">
                            {new Date(issue.reported_at).toLocaleDateString(undefined, { 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <User className="w-5 h-5 text-indigo-600 shrink-0" />
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase">Reporter</p>
                          <p className="text-sm font-medium text-slate-700">{issue.reporter_name || 'Anonymous Citizen'}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-indigo-400" />
                          <p className="text-sm font-bold text-white uppercase tracking-wide">Community Support</p>
                        </div>
                        <p className="text-2xl font-black text-indigo-400">{issue.votes || 0}</p>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">Votes collected from local residents favoring this project resolution.</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-indigo-600" />
                    Detailed Description
                  </h4>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 italic text-slate-600 text-sm leading-relaxed">
                    "{issue.description || 'No detailed description was provided for this incident.'}"
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                   <button 
                    onClick={onClose}
                    className="flex-1 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all uppercase tracking-widest text-xs shadow-lg shadow-slate-200 active:scale-95"
                    id="back-btn"
                   >
                    Back to Dashboard
                   </button>
                </div>
              </div>
            ) : (
              <div className="p-12 text-center">
                <p className="text-slate-500 font-medium">Unable to fetch issue details.</p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
