import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/src/lib/api-client';
import { Issue } from '@/src/types';
import { 
  flexRender, 
  getCoreRowModel, 
  useReactTable, 
  createColumnHelper 
} from '@tanstack/react-table';
import { format } from 'date-fns';
import { cn } from '@/src/lib/utils';
import { 
  MoreVertical, 
  MapPin, 
  Calendar, 
  User, 
  ExternalLink,
  Search,
  Filter
} from 'lucide-react';
import { useState } from 'react';
import { AssignmentModal } from '@/src/components/admin/AssignmentModal';
import { IssueDetailsModal } from '@/src/components/admin/IssueDetailsModal';
import { CreateIssueModal } from '@/src/components/admin/CreateIssueModal';
import { Plus } from 'lucide-react';

const columnHelper = createColumnHelper<Issue>();

export function IncidentHub() {
  const [assignment, setAssignment] = useState<{ id: string, title: string } | null>(null);
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const { data: issuesData, isLoading } = useQuery({
    queryKey: ['scoped-issues-table'],
    queryFn: async () => {
      const res = await apiClient.get('/admin/scoped-issues', {
        params: { limit: 50 }
      });
      // Handle different response structures gracefully
      const issues = res.data.issues || res.data.data || [];
      return (Array.isArray(issues) ? issues : []) as Issue[];
    }
  });

  const columns = [
    columnHelper.accessor('title', {
      header: 'Incident Details',
      cell: info => (
        <div className="flex items-center gap-4 py-2">
          <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden ring-2 ring-slate-50 shrink-0">
             <img src={info.row.original.image_url} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-slate-900 truncate uppercase tracking-tight">{info.getValue()}</p>
            <p className="text-[10px] text-slate-500 font-mono mt-0.5">{info.row.original.issue_number || 'ID-PENDING'}</p>
          </div>
        </div>
      ),
    }),
    columnHelper.accessor('category', {
      header: 'Category',
      cell: info => (
        <span className="text-[10px] font-bold px-2 py-1 bg-slate-100 text-slate-600 rounded-lg uppercase tracking-wider border border-slate-200">
          {info.getValue()}
        </span>
      ),
    }),
    columnHelper.accessor('status', {
      header: 'Workflow State',
      cell: info => (
        <span className={cn(
          "text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter",
          info.getValue() === 'reported' ? "bg-rose-50 text-rose-600 border border-rose-100" :
          info.getValue() === 'assigned' ? "bg-blue-50 text-blue-600 border border-blue-100" :
          info.getValue() === 'in_progress' ? "bg-amber-50 text-amber-600 border border-amber-100" :
          "bg-emerald-50 text-emerald-600 border border-emerald-100"
        )}>
          {info.getValue().replace('_', ' ')}
        </span>
      ),
    }),
    columnHelper.accessor('reported_at', {
      header: 'Reported',
      cell: info => (
        <div className="flex flex-col text-xs font-medium text-slate-600">
          <span className="flex items-center gap-1.5"><Calendar size={12} className="text-slate-400" /> {format(new Date(info.getValue()), 'MMM d, yyyy')}</span>
          <span className="text-[10px] text-slate-400 ml-4 font-mono">{format(new Date(info.getValue()), 'HH:mm')}</span>
        </div>
      ),
    }),
    columnHelper.display({
      id: 'actions',
      cell: info => (
        <div className="flex justify-end gap-2">
          {info.row.original.status === 'reported' && (
            <button 
              onClick={() => setAssignment({ id: info.row.original.id, title: info.row.original.title })}
              className="px-3 py-1.5 bg-blue-600 text-white text-[10px] font-bold rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-600/10"
            >
              ASSIGN
            </button>
          )}
          <button 
            onClick={() => setSelectedIssueId(info.row.original.id)}
            className="p-1.5 hover:bg-slate-100 rounded-lg transition text-slate-400 hover:text-slate-900 border border-transparent hover:border-slate-200"
          >
             <ExternalLink size={14} />
          </button>
        </div>
      ),
    }),
  ];

  const table = useReactTable({
    data: issuesData || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
       <div className="flex justify-between items-center">
          <div>
             <h1 className="text-3xl font-bold text-white tracking-tight">Dispatch Hub</h1>
             <p className="text-sm text-slate-500 mt-0.5 font-medium">Coordinate field technicians and infrastructure repairs</p>
          </div>

          <div className="flex gap-2">
             <button 
               onClick={() => setIsCreateModalOpen(true)}
               className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20 active:scale-95 group"
             >
                <Plus size={16} className="group-hover:rotate-90 transition-transform" />
                <span className="text-xs font-black uppercase tracking-widest">New Incident</span>
             </button>
             <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg">
                <Search size={14} className="text-slate-500" />
                <input type="text" placeholder="Filter incidents..." className="text-xs outline-none bg-transparent w-40 text-slate-300" />
             </div>
             <button className="p-2 bg-slate-900 border border-slate-800 rounded-lg hover:bg-slate-800 transition-colors">
                <Filter size={14} className="text-slate-400" />
             </button>
          </div>
       </div>

       <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                {table.getHeaderGroups().map(headerGroup => (
                  <tr key={headerGroup.id} className="border-b border-slate-800">
                    {headerGroup.headers.map(header => (
                      <th key={header.id} className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-900/50">
                        {flexRender(header.column.columnDef.header, header.getContext())}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {isLoading ? (
                  Array(5).fill(0).map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      <td colSpan={5} className="px-6 py-4 h-16 bg-slate-900/40"></td>
                    </tr>
                  ))
                ) : (issuesData && issuesData.length > 0) ? (
                  table.getRowModel().rows.map(row => (
                    <tr key={row.id} className="hover:bg-slate-800/30 transition-colors group">
                      {row.getVisibleCells().map(cell => (
                        <td key={cell.id} className="px-6 py-4 text-xs font-medium text-slate-300">
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                       Zero records detected in your jurisdiction.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          <div className="p-4 border-t border-slate-800 bg-slate-900/50 flex justify-between items-center">
             <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Records: {issuesData?.length || 0}</span>
             <div className="flex gap-2">
                <button className="px-3 py-1 bg-slate-950 border border-slate-800 rounded text-[10px] font-bold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">Prev</button>
                <button className="px-3 py-1 bg-slate-950 border border-slate-800 rounded text-[10px] font-bold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">Next</button>
             </div>
          </div>
       </div>

       {assignment && (
         <AssignmentModal 
           issueId={assignment.id}
           issueTitle={assignment.title}
           isOpen={!!assignment}
           onClose={() => setAssignment(null)}
         />
       )}

       <IssueDetailsModal 
         issueId={selectedIssueId}
         onClose={() => setSelectedIssueId(null)}
       />

       <CreateIssueModal 
         isOpen={isCreateModalOpen}
         onClose={() => setIsCreateModalOpen(false)}
       />
    </div>
  );
}
